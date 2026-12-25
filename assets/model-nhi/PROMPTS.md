# Prompt tạo model nhí cho trang chủ (Gemini / Nano Banana)

Anh Quynh yêu cầu tạo bằng Gemini (2026-12-24). Ảnh gốc nền xanh lá, sau đó tách nền thành `.webp` trong suốt.

## Phong cách chung (ghép vào cuối mọi prompt)

> Cute chibi 3D-printed toy figurine, chunky rounded shapes, smooth matte plastic with very subtle horizontal 3D-print layer lines, big glossy black eyes with white highlights, big clearly readable facial expression, short stubby arms and legs attached to the body, soft studio light from the upper left, front three-quarter view slightly from above, full body standing, single character centered with margin on every side, nothing cropped. Background is one perfectly flat solid pure green #00FF00, no floor, no cast shadow, no gradient, no green anywhere on the character. No text, no letters, no logos, no watermark. Square 1:1.

## Nhân vật

| File | Vị trí | Prompt riêng |
|---|---|---|
| `may-in` | Dịch vụ | A little desktop 3D printer character with a dodger blue (#1E90FF) frame, face on the front of its thick base, printing a tiny pink cube, beaming open-mouth grin, rosy cheeks, one arm raised waving hello |
| `mu-tot-nghiep` | Sinh viên | A little ivory-white house character (architecture model) with an orchid pink (#bf64b9) roof, wearing a navy graduation cap with a golden tassel, proud smile, sparkling eyes, hands on hips |
| `cuon-nhua` | Vật liệu | A 3D printer filament spool character, ivory spool with coral orange filament wound on it, face on the front disc, loose filament end curling out like a tail, playful wink with tongue sticking out |
| `dau-phun` | Phụ kiện | A 3D printer brass nozzle character, golden hexagonal body tapering to a pointed tip, silver heat-sink fins on top like a hat, small pink drop of melted plastic at the tip, surprised face with wide eyes and round O-shaped mouth, hands on cheeks |
| `banh-rang` | Quy trình | A chunky dodger blue (#1E90FF) gear wheel character with eight rounded teeth, face in the center, focused determined expression with furrowed eyebrows and a firm straight mouth, holding a small silver wrench |
| `thuyen` | Mô hình Sen3D nhận in | A round toy sailboat character with coral orange hull, white cabin, a mast with a small orchid pink flag, face on the hull, extremely excited open-mouth laugh, both arms thrown up in the air |
| `khoi-lap-phuong` | Chuẩn bị file | A soft yellow rounded cube character with beveled edges and blank faces, confused worried expression, eyes looking up, wobbly mouth, one light blue sweat drop on the forehead, one hand scratching its head |
| `hoa-sen` | Liên hệ | A lotus flower character with layered orchid pink (#bf64b9) petals, sitting on a round pale-blue lily pad, gentle happy closed eyes, soft smile, rosy cheeks, hands together in greeting |

## Tình trạng (2026-12-24)

- 8 file `.webp` đang dùng do Claude dựng 3D bằng code theo yêu cầu của anh Quynh (Gemini và Canva hết hạn mức). Sửa ở `tools/model-nhi/render.html`, xuất lại bằng `node tools/model-nhi/render.mjs`.
- Canva đã tạo 2 con, bản gốc nằm trong Canva của anh Quynh: `may-in` (MAHel3PEx-g), `mu-tot-nghiep` (MAHelz83G34). Chưa dùng trên trang.
- Prompt ở trên giữ lại phòng khi muốn tạo bản Gemini/Canva.
