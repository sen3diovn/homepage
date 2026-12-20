const fileInput = document.querySelector('#file-input');
const stage = document.querySelector('[data-drop-zone]');
const canvas = document.querySelector('.viewer-canvas');
const status = document.querySelector('[data-viewer-status]');
const emptyState = document.querySelector('[data-empty-state]');
const fileName = document.querySelector('[data-file-name]');
const fileType = document.querySelector('[data-file-type]');
const fileSize = document.querySelector('[data-file-size]');
const dimensions = document.querySelector('[data-model-dimensions]');
const gridToggle = document.querySelector('[data-toggle-grid]');
const resetButton = document.querySelector('[data-reset-view]');
const retryButton = document.querySelector('[data-retry]');

const copy = {
  vi: {
    'preview.loading': 'Đang nạp trình xem 3D…',
    'preview.noFile': 'Chưa chọn tệp',
    'preview.gridOn': 'Ẩn lưới',
    'preview.gridOff': 'Hiện lưới',
    'preview.loadingFile': 'Đang đọc mô hình…',
    'preview.loaded': 'Đã mở mô hình. Kéo để xoay, cuộn để phóng to.',
    'preview.invalidType': 'Định dạng chưa được hỗ trợ. Hãy chọn file STL, OBJ, 3MF hoặc GLB.',
    'preview.readError': 'Không đọc được mô hình. Hãy kiểm tra file hoặc thử xuất lại từ phần mềm 3D.',
    'preview.loadError': 'Không tải được bộ dựng 3D. Kiểm tra kết nối internet rồi tải lại trang.',
    'preview.fileSizeError': 'Không thể đọc dung lượng file.'
  },
  en: {
    'preview.loading': 'Loading the 3D viewer…',
    'preview.noFile': 'No file selected',
    'preview.gridOn': 'Hide grid',
    'preview.gridOff': 'Show grid',
    'preview.loadingFile': 'Reading model…',
    'preview.loaded': 'Model opened. Drag to rotate and scroll to zoom.',
    'preview.invalidType': 'Unsupported format. Choose an STL, OBJ, 3MF, or GLB file.',
    'preview.readError': 'Could not read the model. Check the file or export it again from your 3D software.',
    'preview.loadError': 'Could not load the 3D viewer. Check your internet connection and reload the page.',
    'preview.fileSizeError': 'Could not read the file size.'
  }
};

const message = (key) => copy[document.documentElement.lang === 'en' ? 'en' : 'vi'][key];
let statusKey = 'preview.loading';
let runtime;
let runtimePromise;
let modelRoot;
let grid;
let scene;
let camera;
let controls;
let renderer;
let fallbackMaterial;
let isGridVisible = true;
let currentModel;

function updateStatus(key, state = '') {
  statusKey = key;
  status.textContent = message(key);
  status.dataset.state = state;
}

function cssColor(token, THREE) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  const probe = document.createElement('canvas');
  const context = probe.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('Canvas color conversion is unavailable.');
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
  return new THREE.Color(red / 255, green / 255, blue / 255);
}

function render() {
  if (renderer && scene && camera) renderer.render(scene, camera);
}

function resizeViewer() {
  if (!renderer || !camera) return;
  const { width, height } = stage.getBoundingClientRect();
  if (!width || !height) return;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  render();
}

async function initializeViewer() {
  if (runtime) return runtime;
  if (runtimePromise) return runtimePromise;

  retryButton.hidden = true;
  updateStatus('preview.loading');
  runtimePromise = (async () => {
    try {
      const [THREE, { OrbitControls }, { STLLoader }, { OBJLoader }, { ThreeMFLoader }, { GLTFLoader }] = await Promise.all([
        import('three'),
        import('three/addons/controls/OrbitControls.js'),
        import('three/addons/loaders/STLLoader.js'),
        import('three/addons/loaders/OBJLoader.js'),
        import('three/addons/loaders/3MFLoader.js'),
        import('three/addons/loaders/GLTFLoader.js')
      ]);

      scene = new THREE.Scene();
      scene.background = cssColor('--color-paper-2', THREE);
      camera = new THREE.PerspectiveCamera(42, 1, 0.01, 1000);
      camera.position.set(4, 3, 5);
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setClearColor(scene.background);

      scene.add(new THREE.HemisphereLight(
        cssColor('--color-paper', THREE),
        cssColor('--color-paper-3', THREE),
        2.2
      ));
      const keyLight = new THREE.DirectionalLight(cssColor('--color-ink', THREE), 2.5);
      keyLight.position.set(4, 6, 5);
      scene.add(keyLight);

      grid = new THREE.GridHelper(
        6,
        12,
        cssColor('--color-rule', THREE),
        cssColor('--color-paper-3', THREE)
      );
      grid.position.y = -0.01;
      scene.add(grid);

      fallbackMaterial = new THREE.MeshStandardMaterial({
        color: cssColor('--color-accent-text', THREE),
        metalness: 0.08,
        roughness: 0.62
      });

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = false;
      controls.target.set(0, 0.8, 0);
      controls.addEventListener('change', render);
      resizeViewer();
      new ResizeObserver(resizeViewer).observe(stage);
      gridToggle.disabled = false;
      runtime = { THREE, STLLoader, OBJLoader, ThreeMFLoader, GLTFLoader };
      updateStatus('preview.noFile');
      return runtime;
    } catch (error) {
      console.error('Sen3D could not initialize the 3D viewer.', error);
      updateStatus('preview.loadError', 'error');
      retryButton.hidden = false;
      runtimePromise = undefined;
      throw error;
    }
  })();

  return runtimePromise;
}

function disposeModel(root) {
  const geometries = new Set();
  const materials = new Set();
  root.traverse((object) => {
    if (object.geometry) geometries.add(object.geometry);
    if (object.material) {
      const objectMaterials = Array.isArray(object.material) ? object.material : [object.material];
      objectMaterials.forEach((material) => {
        Object.values(material).forEach((value) => {
          if (value?.isTexture) value.dispose();
        });
        materials.add(material);
      });
    }
  });
  geometries.forEach((geometry) => geometry.dispose());
  materials.forEach((material) => material.dispose());
}

function prepareModel(parsed, extension) {
  const { THREE } = runtime;
  let content = parsed;
  if (extension === 'stl') {
    content = new THREE.Mesh(parsed, fallbackMaterial);
  }
  if (extension === 'obj') {
    content.traverse((object) => {
      if (object.isMesh) object.material = fallbackMaterial;
    });
  }

  content.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(content);
  const size = bounds.getSize(new THREE.Vector3());
  const values = [size.x, size.y, size.z];
  if (!values.every(Number.isFinite) || Math.max(...values) <= 0) {
    throw new Error('The model has no measurable geometry.');
  }

  const center = bounds.getCenter(new THREE.Vector3());
  const scale = 3 / Math.max(...values);
  const wrapper = new THREE.Group();
  wrapper.add(content);
  wrapper.scale.setScalar(scale);
  wrapper.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);

  content.traverse((object) => {
    if (object.isMesh && object.geometry && !object.geometry.attributes.normal) {
      object.geometry.computeVertexNormals();
    }
  });

  return { wrapper, size };
}

function formatDimensions(size) {
  const locale = document.documentElement.lang === 'en' ? 'en' : 'vi';
  const formatter = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  return `${formatter.format(size.x)} × ${formatter.format(size.y)} × ${formatter.format(size.z)}`;
}

function formatFileSize(bytes) {
  const locale = document.documentElement.lang === 'en' ? 'en' : 'vi';
  const units = ['B', 'KB', 'MB', 'GB'];
  let size = bytes;
  let unitIndex = 0;
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex += 1;
  }
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(size)} ${units[unitIndex]}`;
}

async function loadFile(file) {
  if (!file) return;
  const extension = file.name.split('.').pop().toLowerCase();
  if (!['stl', 'obj', '3mf', 'glb'].includes(extension)) {
    updateStatus('preview.invalidType', 'error');
    return;
  }

  try {
    const loaders = await initializeViewer();
    updateStatus('preview.loadingFile');
    await new Promise((resolve) => window.setTimeout(resolve, 0));
    let parsed;
    if (extension === 'obj') {
      parsed = new loaders.OBJLoader().parse(await file.text());
    } else if (extension === 'glb') {
      const buffer = await file.arrayBuffer();
      const gltf = await new Promise((resolve, reject) => {
        new loaders.GLTFLoader().parse(buffer, '', resolve, reject);
      });
      parsed = gltf.scene || gltf.scenes[0];
    } else {
      const buffer = await file.arrayBuffer();
      parsed = extension === 'stl'
        ? new loaders.STLLoader().parse(buffer)
        : new loaders.ThreeMFLoader().parse(buffer);
    }

    const { wrapper, size } = prepareModel(parsed, extension);
    if (modelRoot) {
      scene.remove(modelRoot);
      disposeModel(modelRoot);
    }
    modelRoot = wrapper;
    currentModel = { file, extension, size };
    scene.add(modelRoot);
    controls.target.set(0, 0.8, 0);
    camera.position.set(4, 3, 5);
    controls.update();

    fileName.textContent = file.name;
    fileType.textContent = extension.toUpperCase();
    dimensions.textContent = formatDimensions(size);
    fileSize.textContent = formatFileSize(file.size);
    emptyState.hidden = true;
    resetButton.disabled = false;
    updateStatus('preview.loaded');
    render();
  } catch (error) {
    console.error('Sen3D could not preview the selected 3D file.', error);
    updateStatus('preview.readError', 'error');
  }
}

fileInput.addEventListener('change', async () => {
  const [file] = fileInput.files;
  await loadFile(file);
  fileInput.value = '';
});

stage.addEventListener('dragover', (event) => {
  event.preventDefault();
  stage.classList.add('is-dragging');
});

stage.addEventListener('dragleave', (event) => {
  if (!stage.contains(event.relatedTarget)) stage.classList.remove('is-dragging');
});

stage.addEventListener('drop', async (event) => {
  event.preventDefault();
  stage.classList.remove('is-dragging');
  await loadFile(event.dataTransfer.files[0]);
});

gridToggle.addEventListener('click', () => {
  isGridVisible = !isGridVisible;
  grid.visible = isGridVisible;
  gridToggle.setAttribute('aria-pressed', String(isGridVisible));
  gridToggle.dataset.i18n = isGridVisible ? 'preview.gridOn' : 'preview.gridOff';
  gridToggle.textContent = message(gridToggle.dataset.i18n);
  render();
});

resetButton.addEventListener('click', () => {
  if (!modelRoot) return;
  controls.reset();
  controls.target.set(0, 0.8, 0);
  camera.position.set(4, 3, 5);
  controls.update();
  render();
});

retryButton.addEventListener('click', async () => {
  try {
    await initializeViewer();
  } catch {
    return;
  }
});

document.querySelectorAll('[data-language-choice]').forEach((button) => {
  button.addEventListener('click', () => {
    window.setTimeout(() => {
      status.textContent = message(statusKey);
      gridToggle.textContent = message(isGridVisible ? 'preview.gridOn' : 'preview.gridOff');
      if (currentModel) {
        dimensions.textContent = formatDimensions(currentModel.size);
        fileSize.textContent = formatFileSize(currentModel.file.size);
      }
    });
  });
});

initializeViewer().catch(() => {});
