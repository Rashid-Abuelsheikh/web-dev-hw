import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import "./App.css";

type Photo = {
  id: number | null;
  title: string;
  photographer: string;
  price: string;
  image: string;
};

const defaultPhotos: Photo[] = [
  {
    id: 1,
    title: "Studio Portrait",
    photographer: "Rashid",
    price: "85",
    image: "/photos/01.jpg",
  },
  {
    id: 2,
    title: "Vintage Car",
    photographer: "Rashid",
    price: "120",
    image: "/photos/02.jpg",
  },
  {
    id: 3,
    title: "Temple Reflection",
    photographer: "Rashid",
    price: "150",
    image: "/photos/05.jpg",
  },
];

export default function App() {
  const [photos, setPhotos] = useState<Photo[]>(() => {
    try {
      const saved = localStorage.getItem("photos");
      return saved ? JSON.parse(saved) : defaultPhotos;
    } catch {
      return defaultPhotos;
    }
  });

  const [form, setForm] = useState<Photo>({
    id: null,
    title: "",
    photographer: "",
    price: "",
    image: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("photos", JSON.stringify(photos));
  }, [photos]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Image too large (max 2MB)");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm({ ...form, image: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setForm({
      id: null,
      title: "",
      photographer: "",
      price: "",
      image: "",
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.title || !form.photographer) {
      alert("Title and Photographer are required");
      return;
    }

    if (isEditing) {
      setPhotos(photos.map((p) => (p.id === form.id ? form : p)));
      setIsEditing(false);
    } else {
      setPhotos([...photos, { ...form, id: Date.now() }]);
    }

    resetForm();
  };

  const handleEdit = (photo: Photo) => {
    setForm(photo);
    setIsEditing(true);
  };

  const handleDelete = (id: number | null) => {
    setPhotos(photos.filter((p) => p.id !== id));
  };

  const clearAll = () => {
    if (!window.confirm("Delete all photos?")) return;
    localStorage.removeItem("photos");
    setPhotos([]);
  };

  const filteredPhotos = photos.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.photographer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto mt-8 max-w-5xl px-4 pb-10">
      <h2 className="mb-6 text-center text-2xl font-bold">
        📷 Photo Store CRUD
      </h2>

      {/* Search + Clear All */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <input
          type="text"
          placeholder="Search by title or photographer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-sm rounded border border-gray-300 px-3 py-2"
        />
        <button
          onClick={clearAll}
          className="rounded bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-700"
        >
          Clear All
        </button>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-md"
      >
        <div className="grid grid-cols-1 gap-2 md:grid-cols-12">
          <div className="md:col-span-3">
            <input
              type="text"
              name="title"
              placeholder="Photo Title"
              value={form.title}
              onChange={handleChange}
              className="w-full rounded border border-gray-300 px-3 py-2"
            />
          </div>

          <div className="md:col-span-3">
            <input
              type="text"
              name="photographer"
              placeholder="Photographer"
              value={form.photographer}
              onChange={handleChange}
              className="w-full rounded border border-gray-300 px-3 py-2"
            />
          </div>

          <div className="md:col-span-2">
            <input
              type="number"
              name="price"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              className="w-full rounded border border-gray-300 px-3 py-2"
            />
          </div>

          <div className="md:col-span-2">
            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="w-full rounded border border-gray-300 px-2 py-2 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <button className="w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
              {isEditing ? "Update" : "Add"}
            </button>
          </div>
        </div>
      </form>

      {/* Photos Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
        {filteredPhotos.length === 0 && (
          <p className="col-span-full text-center text-gray-500">
            No photos found
          </p>
        )}

        {filteredPhotos.map((photo) => (
          <div
            key={photo.id}
            className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md"
          >
            {photo.image && (
              <img
                src={photo.image}
                alt={photo.title}
                className="h-48 w-full object-cover"
              />
            )}

            <div className="p-4">
              <h5 className="text-lg font-semibold">{photo.title}</h5>
              <p className="mb-1 text-sm text-gray-600">
                Photographer: {photo.photographer}
              </p>
              <p className="mb-3 font-semibold text-green-600">
                ${photo.price}
              </p>

              <div className="flex justify-between">
                <button
                  onClick={() => handleEdit(photo)}
                  className="rounded bg-yellow-400 px-3 py-1 text-sm hover:bg-yellow-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(photo.id)}
                  className="rounded bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
