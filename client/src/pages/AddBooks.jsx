import { useState } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";

import BooksService from "../service/books.service";

const AddBook = () => {

  const [book, setBook] = useState({
    title: "",
    author: "",
    category: "",
    publishYear: "",
    isbn: "",
    publisher: "",
    edition: "",
    pageCount: "",
    language: "",
    genre: "",
    description: "",
    coverImage: "",
    location: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBook({ ...book, [name]: value });
  };

  const resetForm = () => {
    setBook({
      title: "",
      author: "",
      category: "",
      publishYear: "",
      isbn: "",
      publisher: "",
      edition: "",
      pageCount: "",
      language: "",
      genre: "",
      description: "",
      coverImage: "",
      location: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const currentYear = new Date().getFullYear();
    if (parseInt(book.publishYear) > currentYear) {
      Swal.fire({
        title: "ข้อมูลผิดพลาด",
        text: "ปีที่พิมพ์ไม่สามารถเป็นปีในอนาคตได้",
        icon: "warning",
      });
      return;
    }

    try {
      const bookDataToSend = {
        ...book,
        pageCount: parseInt(book.pageCount) || 0,
        publishYear: parseInt(book.publishYear) || currentYear,
      };

      const res = await BooksService.insertBook(bookDataToSend);
      if (res.status === 201) {
        Swal.fire({
          title: "เพิ่มหนังสือเรียบร้อย!", 
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        }).then(() => {
          navigate("/books"); 
        });
      }
    } catch (error) {
      console.error("Error adding book:", error.response);
      Swal.fire({
        title: "ผิดพลาด",
        text: error.response?.data?.message || error.message || "มีบางอย่างผิดพลาด",
        icon: "error",
      });
    }
  };

  return (
    <div className="flex justify-center py-12 bg-white sm:bg-gray-50">
      <div className="card w-full max-w-4xl shadow-lg border border-gray-200 rounded-2xl bg-white">
        <form onSubmit={handleSubmit} className="card-body p-8 sm:p-12">
          <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
            Add New Book {/* แก้ไขหัวข้อ */}
          </h1>

          {/* 5. แก้ไข JSX ทั้งหมดให้เป็นฟอร์มของ Book */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Title</span>
              <input type="text" name="title" value={book.title} onChange={handleChange} placeholder="e.g., The Great Gatsby" className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Author</span>
              <input type="text" name="author" value={book.author} onChange={handleChange} placeholder="e.g., F. Scott Fitzgerald" className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Category</span>
              <input type="text" name="category" value={book.category} onChange={handleChange} placeholder="e.g., Classic Literature" className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>
            
            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Genre</span>
              <input type="text" name="genre" value={book.genre} onChange={handleChange} placeholder="e.g., Fiction" className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>
            
            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Published Year</span>
              <input type="number" name="publishYear" value={book.publishYear} onChange={handleChange} placeholder="e.g., 1925" className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Page Count</span>
              <input type="number" name="pageCount" value={book.pageCount} onChange={handleChange} placeholder="e.g., 180" className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Publisher</span>
              <input type="text" name="publisher" value={book.publisher} onChange={handleChange} placeholder="e.g., Scribner" className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Edition</span>
              <input type="text" name="edition" value={book.edition} onChange={handleChange} placeholder="e.g., First Edition" className="input input-bordered border-gray-300 w-full focus:border-orange-500" />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Language</span>
              <input type="text" name="language" value={book.language} onChange={handleChange} placeholder="e.g., English" className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">ISBN</span>
              <input type="text" name="isbn" value={book.isbn} onChange={handleChange} placeholder="e.g., 978-..." className="input input-bordered border-gray-300 w-full focus:border-orange-500" />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Location</span>
              <input type="text" name="location" value={book.location} onChange={handleChange} placeholder="e.g., A1-B2-C3" className="input input-bordered border-gray-300 w-full focus:border-orange-500" />
            </label>
            
             <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Cover Image (URL)</span>
              <input type="text" name="coverImage" value={book.coverImage} onChange={handleChange} placeholder="https://..." className="input input-bordered border-gray-300 w-full focus:border-orange-500" />
            </label>
          </div>

          <label className="form-control w-full mt-4">
            <span className="label-text font-semibold text-gray-700">Description</span>
            <textarea name="description" value={book.description} onChange={handleChange} placeholder="A short summary..." className="textarea textarea-bordered border-gray-300 w-full focus:border-orange-500" rows={4} required />
          </label>
          
          <div className="flex justify-end gap-4 mt-8">
            <button type="button" className="btn btn-ghost border-gray-300 text-gray-700 hover:bg-gray-100" onClick={resetForm}>
              Reset
            </button>
            <button type="submit" className="btn text-white bg-orange-500 border-orange-500 hover:bg-orange-600">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBook;