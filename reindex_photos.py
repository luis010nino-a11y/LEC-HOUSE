import os

dir_path = r"d:\LEC HOUSE\public\assets\familia"

# Files to delete
to_delete = ["familia_2.jpg", "familia_23.jpg"]
for f in to_delete:
    p = os.path.join(dir_path, f)
    if os.path.exists(p):
        os.remove(p)
        print(f"Removed {f}")

# Get remaining files
files = [f for f in os.listdir(dir_path) if f.startswith("familia_") and f.endswith(".jpg")]

# Sort by numeric part
def get_num(filename):
    return int(filename.split('_')[1].split('.')[0])

files.sort(key=get_num)

# Rename to contiguous sequence starting from 1
for i, f in enumerate(files):
    new_name = f"familia_tmp_{i+1}.jpg"
    os.rename(os.path.join(dir_path, f), os.path.join(dir_path, new_name))

for i, f in enumerate(files):
    tmp_name = f"familia_tmp_{i+1}.jpg"
    final_name = f"familia_{i+1}.jpg"
    os.rename(os.path.join(dir_path, tmp_name), os.path.join(dir_path, final_name))

print("Re-indexing complete. Total files:", len(files))
