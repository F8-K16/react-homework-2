import { useEffect } from "react";
import { useRef } from "react";

function Modal({ type, data, onClose }) {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const handleClickOutside = (e) => {
    if (!modalRef.current.contains(e.target) && type === "details") {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-gray-500/50 flex items-center justify-center z-50"
      onMouseDown={handleClickOutside}
    >
      <div
        ref={modalRef}
        className="bg-white p-8 rounded-xl max-w-4xl w-full relative"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-2 right-4 text-2xl font-bold text-gray-600 hover:text-gray-900"
          onClick={onClose}
        >
          &times;
        </button>

        {type === "details" && (
          <>
            <h2 className="text-2xl font-bold mb-4 mt-5 text-gray-800 border-b pb-2">
              {data.title}
            </h2>

            <p className="text-gray-700 leading-relaxed mb-10">{data.body}</p>

            <div className="grid grid-cols-4 gap-4 border-b pb-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-700">
                  <i
                    className="fa-solid fa-user"
                    style={{ color: "#000000" }}
                  ></i>{" "}
                  User ID:
                </span>{" "}
                {data.userId}
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-700">
                  <i
                    className="fa-regular fa-eye"
                    style={{ color: "#B197FC" }}
                  ></i>{" "}
                  Views:
                </span>{" "}
                {data.views}
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-700">
                  <i
                    className="fa-regular fa-thumbs-up"
                    style={{ color: "#20d9cd" }}
                  ></i>{" "}
                  Likes:
                </span>{" "}
                {data.reactions?.likes ?? 0}
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-700">
                  <i
                    className="fa-regular fa-thumbs-down"
                    style={{ color: "#f01919" }}
                  ></i>{" "}
                  Dislikes:
                </span>{" "}
                {data.reactions?.dislikes ?? 0}
              </div>
            </div>

            <div className="mt-4">
              <h3 className="text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Modal;
