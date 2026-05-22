// export default function PortalCard() {
//   return (
//     <div
//       className="
//       absolute
//       flex
//       items-center
//       gap-3
//       px-4
//       py-3
//       rounded-3xl
//       bg-[#B7B3FF]
//       shadow-lg
//       w-[260px]
//     "
//     >
//       <div className="w-1 h-10 bg-orange-400 rounded-full" />

//       <img
//         src="https://i.pravatar.cc/40"
//         className="w-10 h-10 rounded-full"
//       />

//       <div>
//         <h4 className="text-sm font-semibold">
//           John Doe - Portal
//         </h4>

//         <p className="text-xs opacity-70">
//           Could you review my document?
//         </p>
//       </div>
//     </div>
//   );
// }


export default function PortalCard() {
  return (
    <div
      className="
        flex
        items-center
        gap-3
        px-4
        py-3
        rounded-3xl
        bg-[#B7B3FF]
        shadow-2xl
        w-[260px]
        z-20
      "
    >
      <div className="w-1 h-10 bg-orange-400 rounded-full" />

      <img
        src="https://i.pravatar.cc/40"
        alt="profile"
        className="w-10 h-10 rounded-full"
      />

      <div>
        <h4 className="text-sm font-semibold text-[#2B234E]">
          John Doe - Portal
        </h4>

        <p className="text-xs text-[#4B4B6A]">
          Could you review my document?
        </p>
      </div>
    </div>
  );
}