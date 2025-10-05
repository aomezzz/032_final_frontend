import { useState } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import JournalsService from "../service/journals.service";

const AddJournal = () => {
  const navigate = useNavigate();

  const [journal, setJournal] = useState({
    title: "",
    author: "",
    category: "",
    publishYear: "",
    issn: "",
    volume: "",
    issue: "",
    publicationFrequency: "",
    publisher: "", 
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setJournal({ ...journal, [name]: value });
  };

  const resetForm = () => {
    setJournal({
      title: "",
      author: "",
      category: "",
      publishYear: "",
      issn: "",
      volume: "",
      issue: "",
      publicationFrequency: "",
      publisher: "",
      description: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const journalDataToSend = {
        ...journal,
        publishYear: parseInt(journal.publishYear) || new Date().getFullYear(),
      };
      
      const res = await JournalsService.createJournal(journalDataToSend);
      if (res.status === 201) {
        Swal.fire({
          title: "เพิ่มวารสารเรียบร้อย!",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        }).then(() => {
          navigate("/journals");
        });
      }
    } catch (err) {
      console.error("Error adding journal:", err.response);
      Swal.fire("Error", err.response?.data?.message || "Failed to add journal.", "error");
    }
  };

  return (
    <div className="flex justify-center py-12 bg-white sm:bg-gray-50">
      <div className="card w-full max-w-4xl shadow-lg border border-gray-200 rounded-2xl bg-white">
        <form onSubmit={handleSubmit} className="card-body p-8 sm:p-12">
          <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
            Add New Journal
          </h1>

          {/* 4. สร้างฟอร์มแบบปกติ (Explicit Form) เพื่อการควบคุมที่ดีกว่า */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Title</span>
              <input type="text" name="title" value={journal.title} onChange={handleChange} className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Author / Organization</span>
              <input type="text" name="author" value={journal.author} onChange={handleChange} className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Publisher</span>
              <input type="text" name="publisher" value={journal.publisher} onChange={handleChange} className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Category</span>
              <input type="text" name="category" value={journal.category} onChange={handleChange} placeholder="e.g., Science, Medical" className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Published Year</span>
              <input type="number" name="publishYear" value={journal.publishYear} onChange={handleChange} className="input input-bordered border-gray-300 w-full focus:border-orange-500" required />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">ISSN</span>
              <input type="text" name="issn" value={journal.issn} onChange={handleChange} className="input input-bordered border-gray-300 w-full focus:border-orange-500" />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Volume</span>
              <input type="text" name="volume" value={journal.volume} onChange={handleChange} placeholder="e.g., Vol. 15" className="input input-bordered border-gray-300 w-full focus:border-orange-500" />
            </label>

            <label className="form-control w-full">
              <span className="label-text font-semibold text-gray-700">Issue</span>
              <input type="text" name="issue" value={journal.issue} onChange={handleChange} placeholder="e.g., Issue 3" className="input input-bordered border-gray-300 w-full focus:border-orange-500" />
            </label>

            <label className="form-control w-full md:col-span-2">
              <span className="label-text font-semibold text-gray-700">Publication Frequency</span>
              <select name="publicationFrequency" value={journal.publicationFrequency} onChange={handleChange} className="select select-bordered border-gray-300 w-full focus:border-orange-500" required>
                <option value="" disabled>Select frequency</option>
                <option value="WEEKLY">Weekly</option>
                <option value="MONTHLY">Monthly</option>
                <option value="QUARTERLY">Quarterly</option>
                <option value="ANNUALLY">Annually</option>
              </select>
            </label>
          </div>

          <label className="form-control w-full mt-4">
            <span className="label-text font-semibold text-gray-700">Description</span>
            <textarea name="description" value={journal.description} onChange={handleChange} className="textarea textarea-bordered border-gray-300 w-full focus:border-orange-500" rows={4} />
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

export default AddJournal;