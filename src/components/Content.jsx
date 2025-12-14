import { useEffect, useState } from "react";

import { instance } from "../utils/axios";
import Modal from "./Modal";
import Pagination from "./Pagination";

const LIMIT_POSTS = 12;
const PAGINATION_GROUP = 5;

function Content() {
  const [posts, setPosts] = useState([]);
  const [order, setOrder] = useState("desc");
  const [modalType, setModalType] = useState(null);
  const [modalData, setModalData] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchValue, setSearchValue] = useState("");

  const [totalPosts, setTotalPosts] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(totalPosts / LIMIT_POSTS));

  const getPagination = async (page, order) => {
    setLoading(true);
    setError("");

    try {
      const skip = (page - 1) * LIMIT_POSTS;

      const res = await instance.get("/posts", {
        params: {
          limit: LIMIT_POSTS,
          skip,
          sortBy: "id",
          order,
        },
      });

      setPosts(res.data.posts);
      setTotalPosts(res.data.total);
      setCurrentPage(page);
    } catch (err) {
      setError(`Không thể tải danh sách bài viết. Lỗi ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const getPostDetail = async (id) => {
    setLoading(true);
    setError("");

    try {
      const res = await instance.get(`posts/${id}`);
      setModalData(res.data);
      setModalType("details");
    } catch (err) {
      setError(`Không thể tải chi tiết bài viết. Lỗi ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleChangeOrder = async (newOrder) => {
    setOrder(newOrder);
    setSearchValue("");
  };

  const handleChangePage = (page) => {
    setCurrentPage(page);
    getPagination(page, order);
  };

  useEffect(() => {
    if (searchValue.trim() === "") return;

    const delay = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const res = await instance.get("posts/search", {
          params: { q: searchValue },
        });

        setPosts(res.data.posts);
        if (res.data.posts.length === 0) {
          setError(`Không tìm thấy bài viết nào với từ khóa "${searchValue}".`);
        }
      } catch (err) {
        setError(`Lỗi tìm kiếm. Vui lòng thử lại. Lỗi ${err.message}`);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(delay);
  }, [searchValue]);

  useEffect(() => {
    if (searchValue.trim() !== "") return;

    order && getPagination(1, order);
  }, [order, searchValue]);

  return (
    <>
      {loading ? (
        <div className="flex fixed inset-0 bg-gray-200/70 items-center justify-center z-50">
          <div className="loader border-4 border-t-blue-500 border-gray-300 rounded-full w-12 h-12 animate-spin"></div>
        </div>
      ) : (
        <>
          <div className="w-full flex flex-col items-center">
            <h1 className="text-4xl font-bold mb-6">Blogs</h1>
            <div className="w-full max-w-3xl">
              <input
                value={searchValue}
                onInput={(e) => setSearchValue(e.target.value)}
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Tìm kiếm..."
              />
            </div>
            {error && <p className="mt-4 text-red-500 font-medium">{error}</p>}
          </div>

          {/* Posts */}
          <div className="w-full flex items-center justify-between">
            <div className="tabs flex overflow-hidden border border-[#ccc] bg-[#f1f1f1] my-14 justify-start">
              <button
                className={`py-2 px-6 font-medium transition-colors duration-200 cursor-pointer border-r border-r-[#ccc] ${
                  order === "desc"
                    ? "bg-white text-[#3b82f6] border-b-2 border-b-blue-600"
                    : ""
                }`}
                onClick={() => handleChangeOrder("desc")}
              >
                Mới nhất
              </button>
              <button
                className={`py-2 px-6 font-medium transition-colors duration-200 cursor-pointer ${
                  order === "asc"
                    ? "bg-white text-[#3b82f6] border-b-2 border-b-blue-600"
                    : ""
                }`}
                onClick={() => handleChangeOrder("asc")}
              >
                Cũ nhất
              </button>
            </div>
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Thêm mới
            </button>
          </div>

          {posts.length === 0 && !loading && !error && (
            <p className="text-gray-600 text-center mt-10">
              Không có bài viết nào để hiển thị.
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-gray-50 p-4 rounded-xl shadow hover:shadow-lg transition flex flex-col h-full"
              >
                <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                <p className="text-gray-600 mb-8 line-clamp-3">{post.body}</p>
                <div className="flex justify-between items-center mt-auto">
                  <button
                    onClick={() => {
                      getPostDetail(post.id);
                    }}
                    className="text-blue-500 hover:underline cursor-pointer"
                  >
                    Xem chi tiết
                  </button>
                  <div className="flex gap-2">
                    <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                      Sửa
                    </button>
                    <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {!searchValue.trim() && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={PAGINATION_GROUP}
              onChangePage={handleChangePage}
            />
          )}

          {/* Modal */}
          {modalType && (
            <Modal
              type={modalType}
              data={modalData}
              onClose={() => setModalType(null)}
            />
          )}
        </>
      )}
    </>
  );
}

export default Content;
