import json

# Contoh data yang ingin diserialisasi
data = {
    "message": "HACKED!"
}

# Serialisasi menggunakan json
with open("data.json", "w") as f:
    json.dump(data, f)

# Membaca kembali data dari file
with open("data.json", "r") as f:
    loaded_data = json.load(f)
    print(loaded_data["message"])