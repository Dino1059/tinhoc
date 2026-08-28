import json
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CORE_PATH = os.path.join(BASE_DIR, "quiz_core183.json")
GARBAGE_PATH = os.path.join(BASE_DIR, "quiz_removed_garbage.json")
DATA_JSON_PATH = os.path.join(BASE_DIR, "data.json")
DATA_JS_PATH = os.path.join(BASE_DIR, "data.js")
QUIZ_JSON_PATH = os.path.join(BASE_DIR, "quiz.json")
EXAMS60_PATH = os.path.join(BASE_DIR, "exams60.json")

with open(CORE_PATH, "r", encoding="utf-8") as f:
    core = json.load(f)

# ====================================================
# STEP 1: Tách 16 câu rác ra file riêng
# ====================================================
remove_1based = [152, 153, 155, 158, 159, 160, 161, 162, 164, 165, 166, 167, 168, 169, 170]

# Also detect any remaining garbage not in the explicit list
for i, item in enumerate(core):
    idx = i + 1
    if idx in remove_1based:
        continue
    q = item.get("question", "")
    ans = item.get("answer", "")
    opts = item.get("options", [])
    has_garbage_opt = any("**" in o or "####" in o for o in opts)
    has_garbage_ans = "**" in ans or "####" in ans
    no_answer = "Chưa có" in ans or ans.strip() in ["A. **", "**"]
    if (has_garbage_opt or has_garbage_ans or no_answer) and idx not in [75, 131, 140, 150, 154, 156]:
        remove_1based.append(idx)

remove_0based = set(i - 1 for i in remove_1based)

garbage_items = [core[i] for i in sorted(remove_0based)]
with open(GARBAGE_PATH, "w", encoding="utf-8") as f:
    json.dump(garbage_items, f, ensure_ascii=False, indent=2)

print(f"✅ Đã tách {len(garbage_items)} câu rác vào quiz_removed_garbage.json:")
for gi, item in enumerate(garbage_items, 1):
    q = item["question"][:70]
    print(f"   {gi}. {q}...")

# ====================================================
# STEP 2: Xóa câu rác khỏi core
# ====================================================
clean_core = [item for i, item in enumerate(core) if i not in remove_0based]
print(f"\n✅ Còn lại {len(clean_core)} câu sạch")

# ====================================================
# STEP 3: Sửa 3 câu sai đáp án chuyên môn
# ====================================================
fixes = []
for item in clean_core:
    q = item["question"]

    # Fix 1: Menu thao tác lớp ảnh → Layer
    if "Menu nào để thao tác với các lớp ảnh" in q:
        old = item["answer"]
        item["answer"] = "D. D layer"
        fixes.append(f"[Layer] '{old}' → 'D. D layer'")

    # Fix 2: CSS kiểu hiển thị → display
    if "thiết lập kiểu hiển thị" in q.lower() and "CSS" in q:
        old = item["answer"]
        item["options"] = ["A. display", "B. position", "C. visibility", "D. float"]
        item["answer"] = "A. display"
        fixes.append(f"[display] '{old}' → 'A. display' + 4 options mới")

    # Fix 3: Bóng đổ bên ngoài → Drop Shadow
    if "bóng đổ bên ngoài" in q.lower():
        old = item["answer"]
        item["options"] = ["A. Inner Shadow", "B. Satin", "C. Outer Glow", "D. Drop Shadow"]
        item["answer"] = "D. Drop Shadow"
        fixes.append(f"[Drop Shadow] '{old}' → 'D. Drop Shadow' + sửa option D")

# ====================================================
# STEP 4: Bổ sung options cho 2 câu
# ====================================================
for item in clean_core:
    q = item["question"]

    # Câu 131: Thêm D. TIFF
    if "không phải là tệp dữ liệu RASTER" in q:
        if len(item["options"]) < 4:
            item["options"].append("D. TIFF")
            fixes.append(f"[TIFF] Bổ sung D. TIFF cho câu RASTER")

    # Câu 154: Thêm C, D
    if "vnua.edu.vn" in q:
        if len(item["options"]) < 4:
            item["options"].extend(["C. địa chỉ IP", "D. giao thức HTTP"])
            fixes.append(f"[vnua] Bổ sung C. địa chỉ IP, D. giao thức HTTP")

# ====================================================
# STEP 5: Re-index IDs
# ====================================================
for i, item in enumerate(clean_core):
    item["id"] = i + 1

# ====================================================
# STEP 6: Save quiz_core183.json
# ====================================================
with open(CORE_PATH, "w", encoding="utf-8") as f:
    json.dump(clean_core, f, ensure_ascii=False, indent=2)

# ====================================================
# STEP 7: Also fix the same answers in data.json (full 338)
# ====================================================
with open(DATA_JSON_PATH, "r", encoding="utf-8") as f:
    full_data = json.load(f)

# Apply same fixes to full data
garbage_questions_text = set(item["question"] for item in garbage_items)

# Remove garbage from full data
full_clean = [item for item in full_data if item["question"] not in garbage_questions_text]

for item in full_clean:
    q = item["question"]
    if "Menu nào để thao tác với các lớp ảnh" in q:
        item["answer"] = "D. D layer"
    if "thiết lập kiểu hiển thị" in q.lower() and "CSS" in q:
        item["options"] = ["A. display", "B. position", "C. visibility", "D. float"]
        item["answer"] = "A. display"
    if "bóng đổ bên ngoài" in q.lower():
        item["options"] = ["A. Inner Shadow", "B. Satin", "C. Outer Glow", "D. Drop Shadow"]
        item["answer"] = "D. Drop Shadow"
    if "không phải là tệp dữ liệu RASTER" in q:
        if len(item.get("options", [])) < 4:
            item["options"].append("D. TIFF")
    if "vnua.edu.vn" in q:
        if len(item.get("options", [])) < 4:
            item["options"].extend(["C. địa chỉ IP", "D. giao thức HTTP"])

# Re-index
for i, item in enumerate(full_clean):
    item["id"] = i + 1

with open(DATA_JSON_PATH, "w", encoding="utf-8") as f:
    json.dump(full_clean, f, ensure_ascii=False, indent=2)

with open(QUIZ_JSON_PATH, "w", encoding="utf-8") as f:
    json.dump(full_clean, f, ensure_ascii=False, indent=2)

# ====================================================
# STEP 8: Rebuild data.js with CORE_183_DATA + KNOWLEDGE_DATA + EXAMS
# ====================================================
exams_data = []
if os.path.exists(EXAMS60_PATH):
    with open(EXAMS60_PATH, "r", encoding="utf-8") as f:
        exams_data = json.load(f)
    # Fix exam answers too
    for exam in exams_data:
        exam["questions"] = [q for q in exam["questions"] if q["question"] not in garbage_questions_text]
        for q in exam["questions"]:
            if "Menu nào để thao tác với các lớp ảnh" in q["question"]:
                q["answer"] = "D. D layer"
            if "thiết lập kiểu hiển thị" in q["question"].lower() and "CSS" in q["question"]:
                q["options"] = ["A. display", "B. position", "C. visibility", "D. float"]
                q["answer"] = "A. display"
            if "bóng đổ bên ngoài" in q["question"].lower():
                q["options"] = ["A. Inner Shadow", "B. Satin", "C. Outer Glow", "D. Drop Shadow"]
                q["answer"] = "D. Drop Shadow"
    with open(EXAMS60_PATH, "w", encoding="utf-8") as f:
        json.dump(exams_data, f, ensure_ascii=False, indent=2)

js_content = f"const KNOWLEDGE_DATA = {json.dumps(full_clean, ensure_ascii=False, indent=2)};\n"
js_content += f"const CORE_183_DATA = {json.dumps(clean_core, ensure_ascii=False, indent=2)};\n"
js_content += f"const EXAMS_60_DATA = {json.dumps(exams_data, ensure_ascii=False, indent=2)};\n"

with open(DATA_JS_PATH, "w", encoding="utf-8") as f:
    f.write(js_content)

# ====================================================
# REPORT
# ====================================================
print(f"\n📋 SỬA ĐỔI ĐÃ ÁP DỤNG ({len(fixes)} thay đổi):")
for fix in fixes:
    print(f"   ✏️ {fix}")

print(f"\n📊 KẾT QUẢ CUỐI CÙNG:")
print(f"   - quiz_core183.json:          {len(clean_core)} câu sạch")
print(f"   - quiz_removed_garbage.json:  {len(garbage_items)} câu rác đã tách riêng")
print(f"   - data.json (full):           {len(full_clean)} câu (đã xóa rác + sửa đáp án)")
print(f"   - quiz.json:                  {len(full_clean)} câu (đồng bộ)")
print(f"   - data.js:                    Đã rebuild KNOWLEDGE_DATA + CORE_183_DATA + EXAMS_60_DATA")
