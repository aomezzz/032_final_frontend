import { useNavigate } from "react-router";

const ItemsCard = ({ items, type, children, onDelete }) => {
  const navigate = useNavigate();

  if (!items) return null;

  const handleEdit = () => {
    let apiType = "";
    if (type === "book") apiType = "books";
    else if (type === "comic") apiType = "comics";
    else if (type === "journal") apiType = "journals";

    navigate(`/update/${apiType}/${items.itemId}`);
  };

  return (
    <div className="card bg-white shadow-md border border-gray-300">
      <div className="card-body">
        <h2 className="card-title text-black">{items.title || "-"}</h2>
        {items.author && <p className="text-gray-700">✍️ {items.author}</p>}

        <div className="mt-3 space-y-1 text-sm text-gray-800">
          {items.category && <p><strong>หมวดหมู่:</strong> {items.category}</p>}
          {items.publishYear && <p><strong>ปีที่พิมพ์:</strong> {items.publishYear}</p>}
          {items.isbn && <p><strong>ISBN:</strong> {items.isbn}</p>}
          {items.publisher && <p><strong>สำนักพิมพ์:</strong> {items.publisher}</p>}
          {children}
        </div>

        <div className="border-t border-gray-200 my-3"></div>
        <div className="flex justify-end gap-2">
          <button
            className="btn btn-outline btn-sm border-black text-black hover:bg-black hover:text-white"
            onClick={() => onDelete && onDelete(items.itemId, type)}
          >
            ลบ
          </button>
          <button
            className="btn btn-sm bg-black text-white hover:bg-gray-800"
            onClick={handleEdit}
          >
            แก้ไข
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemsCard;
