import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { cn } from "../../utils/cn";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getMe } from "../../api/members/me";
import { useAuthStore } from "../../stores/auth-store";

export function Header() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const accessToken = useAuthStore((state) => state.accessToken);
  const setAccessToken = useAuthStore((state) => state.setAccessToken);

  const meQuery = useQuery({
    queryKey: ["members", "me"],
    queryFn: getMe,
    enabled: Boolean(accessToken),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const handleLogout = async () => {
    await queryClient.cancelQueries({ queryKey: ["members", "me"] });
    await queryClient.cancelQueries({ queryKey: ["favorites"] });
    queryClient.removeQueries({ queryKey: ["members", "me"] });
    queryClient.removeQueries({ queryKey: ["favorites"] });

    setAccessToken(null);
    navigate({ to: "/login" });
  };

  return (
    <header className="w-full bg-white border-b border-[#e5e7eb] py-[12px] box-border">
      <div className="max-w-[1080px] mx-auto px-[20px] flex justify-between items-center">
        {/* 왼쪽: 로고 및 내비게이션 메뉴 */}
        <div className="flex items-center gap-[32px]">
          <div className="text-[18px] font-[900] text-[#111111] tracking-[-0.5px]">
            UMCine
          </div>

          <nav className="flex gap-[20px]">
            <Link
              to="/"
              className={cn(
                "no-underline text-[13px] font-[600] text-[#6b7280] transition-colors hover:text-[#111111]",
                pathname === "/" && "text-[#111111] font-bold"
              )}
            >
              영화
            </Link>

            <Link
              to="/search"
              className={cn(
                "no-underline text-[13px] font-[600] text-[#6b7280] transition-colors hover:text-[#111111]",
                pathname === "/search" && "text-[#111111] font-bold"
              )}
            >
              검색
            </Link>

            <Link
              to="/my"
              className={cn(
                "no-underline text-[13px] font-[600] text-[#6b7280] transition-colors hover:text-[#111111]",
                pathname === "/my" && "text-[#111111] font-bold"
              )}
            >
              내 정보
            </Link>
          </nav>
        </div>

        {/* 오른쪽: 돋보기 아이콘 버튼 및 로그인/마이페이지/로그아웃 버튼 */}
        <div className="flex items-center gap-[12px]">
          <Link
            to="/search"
            className="bg-[#f9fafb] border border-[#f3f4f6] rounded-[8px] w-[34px] h-[34px] flex items-center justify-center text-[#6b7280] cursor-pointer no-underline"
            aria-label="검색"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </Link>

          {!accessToken ? (
            <Link
              to="/login"
              className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white border-none rounded-[8px] px-[16px] py-[8px] text-[13px] font-[600] cursor-pointer transition-colors no-underline"
            >
              로그인
            </Link>
          ) : meQuery.isLoading ? (
            <span className="h-[34px] w-[72px] animate-pulse rounded-[8px] bg-gray-200" />
          ) : (
            <div className="flex items-center gap-[8px]">
              <Link
                to="/my"
                className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white border-none rounded-[8px] px-[16px] py-[8px] text-[13px] font-[600] cursor-pointer transition-colors no-underline"
              >
                마이페이지
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="bg-white hover:bg-[#f9fafb] text-[#6b7280] border border-[#e5e7eb] rounded-[8px] px-[12px] py-[8px] text-[13px] font-[600] cursor-pointer transition-colors"
              >
                로그아웃
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}