import { Suspense } from "react";
import { SearchPage } from "../../screens/movies/search-page";

export default function Page() {
  return (
    <Suspense fallback={<div className="py-[60px] text-center text-[#6b7280]">검색 페이지 불러오는 중...</div>}>
      <SearchPage />
    </Suspense>
  );
}