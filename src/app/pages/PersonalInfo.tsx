import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";

export function PersonalInfo() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-[1080px] h-[1980px] bg-white overflow-y-auto">
        <div className="p-6">
          {/* 헤더 */}
          <div className="mb-8 border-b-2 border-sky-300 pb-4">
            <button
              onClick={() => navigate("/")}
              className="mb-4 flex items-center gap-2 text-gray-600 hover:text-gray-800"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>돌아가기</span>
            </button>
            <h1 className="text-2xl font-medium text-gray-800">개인정보</h1>
          </div>

          {/* 내용 */}
          <div className="text-gray-600">
            개인정보 페이지 내용이 여기에 표시됩니다.
          </div>
        </div>
      </div>
    </div>
  );
}