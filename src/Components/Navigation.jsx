import { ChevronLeft, ChevronRight } from "lucide-react";
import ProgressIndicator from "./ProgressIndicator";

export default function Navigation({ page, total, next, prev }) {
  return (
    <div
      className="fixed
bottom-5
left-1/2
-translate-x-1/2
w-[92%]
max-w-sm
rounded-full
backdrop-blur-xl
bg-white/40
shadow-xl
px-5
py-4
flex
justify-between
items-center"
    >
      <button
        disabled={page === 0}
        onClick={prev}
        className="disabled:opacity-30"
      >
        <ChevronLeft />
      </button>

      <div className="flex flex-col items-center">
        <ProgressIndicator page={page} total={total} />

        <span className="text-sm mt-2">
          {page + 1} / {total}
        </span>
      </div>

      <button
        disabled={page === total - 1}
        onClick={next}
        className="disabled:opacity-30"
      >
        <ChevronRight />
      </button>
    </div>
  );
}
