import { useState } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import ComicsService from "../service/comics.service";

const AddComic = () => {
  const [comic, setComic] = useState({
    title: "",
    author: "",
    category: "",
    publishYear: "",
    isbn: "",
    series: "",
    volumeNumber: "",
    illustrator: "",
    colorType: "",
    targetAge: "",
    description: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setComic({ ...comic, [name]: value });
  };

  const resetForm = () => {
    setComic({
      title: "",
      author: "",
      category: "",
      publishYear: "",
      isbn: "",
      series: "",
      volumeNumber: "",
      illustrator: "",
      colorType: "",
      targetAge: "",
      description: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const currentYear = new Date().getFullYear();
    if (comic.publishYear && parseInt(comic.publishYear) > currentYear) {
      Swal.fire({
        title: "ข้อมูลผิดพลาด",
        text: "ปีที่พิมพ์ไม่สามารถเป็นปีในอนาคตได้",
        icon: "warning",
      });
      return;
    }

    try {

      const volume = comic.volumeNumber ? parseInt(comic.volumeNumber) : null;
      const year = comic.publishYear ? parseInt(comic.publishYear) : null;

      const comicDataToSend = {
        ...comic,
        volumeNumber: isNaN(volume) ? null : volume,
        publishYear: isNaN(year) ? null : year,
      };

      const res = await ComicsService.insertComic(comicDataToSend);
      
      if (res.status === 201) {
        Swal.fire({
          title: "เพิ่มการ์ตูนเรียบร้อย!",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        }).then(() => {
          navigate("/comics");
        });
      }
    } catch (error) {
      // --- Error Handling ---
      console.error("Error adding comic:", error.response);
      Swal.fire({
        title: "เกิดข้อผิดพลาด",
        text: error.response?.data?.message || "ไม่สามารถเพิ่มข้อมูลได้ กรุณาลองอีกครั้ง",
        icon: "error",
      });
    }
  };

  return (
    <div className="flex justify-center py-12 bg-white sm:bg-gray-50">
      <div className="card w-full max-w-4xl shadow-lg border border-gray-200 rounded-2xl bg-white">
        <form onSubmit={handleSubmit} className="card-body p-8 sm:p-12">
          <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
            Add New Comic
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Title</span>
              <input type="text" name="title" value={comic.title} onChange={handleChange} placeholder="e.g., Spider-Man: Amazing Fantasy" className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Author</span>
              <input type="text" name="author" value={comic.author} onChange={handleChange} placeholder="e.g., Stan Lee" className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Illustrator</span>
              <input type="text" name="illustrator" value={comic.illustrator} onChange={handleChange} placeholder="e.g., Steve Ditko" className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Series</span>
              <input type="text" name="series" value={comic.series} onChange={handleChange} placeholder="e.g., Spider-Man" className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Volume No.</span>
              <input type="number" name="volumeNumber" value={comic.volumeNumber} onChange={handleChange} placeholder="e.g., 1" className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Published Year</span>
              <input type="number" name="publishYear" value={comic.publishYear} onChange={handleChange} placeholder="e.g., 1962" className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Category</span>
              <select name="category" value={comic.category} onChange={handleChange} className="select select-bordered border-gray-300 w-full focus:border-orange-500" required>
                <option value="" disabled>Select a category</option>
                <option value="Superhero">Superhero</option>
                <option value="Action">Action</option>
                <option value="Fantasy">Fantasy</option>
              </select>
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Color Type</span>
              <select name="colorType" value={comic.colorType} onChange={handleChange} className="select select-bordered border-gray-300 w-full focus:border-orange-500" required>
                <option value="" disabled>Select color type</option>
                <option value="FULL_COLOR">Full Color</option>
                <option value="BLACK_AND_WHITE">Black & White</option>
                <option value="MIXED">Mixed</option>
              </select>
            </label>
            
            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Target Age</span>
              <select name="targetAge" value={comic.targetAge} onChange={handleChange} className="select select-bordered border-gray-300 w-full focus:border-orange-500" required>
                <option value="" disabled>Select target age</option>
                <option value="KIDS">Kids</option>
                <option value="TEEN">Teen</option>
                <option value="ADULT">Adult</option>
              </select>
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">ISBN</span>
              <input type="text" name="isbn" value={comic.isbn} onChange={handleChange} placeholder="e.g., 978-..." className="input input-bordered border-gray-300 w-full focus:border-orange-500" />
            </label>
          </div>

          <label className="form-control w-full mt-4">
            <span className="label-text font-semibold text-gray-700">Description</span>
            <textarea name="description" value={comic.description} onChange={handleChange} placeholder="A short summary..." className="textarea textarea-bordered border-gray-300 w-full focus:border-orange-500" rows={4} required />
          </label>
          
          <div className="flex justify-end gap-4 mt-8">
            <button type="button" className="btn btn-ghost border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors" onClick={resetForm}>
              Reset
            </button>
            <button type="submit" className="btn text-white bg-orange-500 border-orange-500 hover:bg-orange-600 shadow-md transition-all duration-300">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddComic;