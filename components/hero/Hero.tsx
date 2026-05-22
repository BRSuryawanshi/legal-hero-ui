// "use client";

// import {
//   Receipt,
//   Briefcase,
//   CheckSquare,
//   FileText,
// } from "lucide-react";

// import FloatingCard from "./FloatingCard";
// import PortalCard from "./PortalCard";
// import BackgroundBlobs from "./BackgroundBlobs";

// export default function Hero() {
//   return (
//     <section
//       className="
//         relative
//         overflow-visible
//         min-h-screen
//         flex
//         items-center
//         px-6
//         lg:px-20
//         py-16
//       "
//     >
//       <BackgroundBlobs />

//       <div
//         className="
//           max-w-7xl
//           mx-auto
//           grid
//           lg:grid-cols-2
//           gap-10
//           items-center
//           w-full
//           relative
//         "
//       >
//         {/* LEFT */}
//         <div className="relative z-20 -mt-20">
//           <h1
//             className="
//               text-5xl
//               lg:text-7xl
//               leading-tight
//               font-light
//               text-[#5A5A7A]
//             "
//           >
//             A single platform to
//             <br />
//             <b>manage </b>
//             every part of
//             <br />
//             your <b>legal work</b>
//           </h1>

//           <p
//             className="
//               mt-6
//               max-w-md
//               text-[#0000FF]
//               leading-8
//             "
//           >
//             Track matters, coordinate schedules,
//             manage clients, centralize documents,
//             and handle communication — all in one
//             system.
//           </p>
//         </div>

//         {/* RIGHT */}
//         <div
//           className="
//             relative
//             h-[550px]
//             block
//             z-10
//           "
//         >
//           {/* Billing */}
//           <FloatingCard
//             icon={Receipt}
//             label="Billing"
//             color="bg-[#2E3BFF]"
//             rotation="rotate-[15deg]"
//             className="absolute top-[60px] right-[1070px] z-50"
//           />

//           {/* Matters */}
//           <FloatingCard
//             icon={Briefcase}
//             label="Matters"
//             color="bg-[#E57B2A]"
//             rotation="-rotate-[36deg]"
//             className="absolute top-[200px] left-[220px] z-30"
//           />

//           {/* Tasks */}
//           <FloatingCard
//             icon={CheckSquare}
//             label="Tasks"
//             color="bg-[#2B234E]"
//             rotation="rotate-0"
//             className="absolute bottom-[250px] left-[250px] z-30"
//           />

//           {/* Documents */}
//           <FloatingCard
//             icon={FileText}
//             label="Documents"
//             color="bg-[#2B234E]"
//             rotation="-rotate-[10deg]"
//             className="absolute bottom-[70px] right-[0px] z-30"
//           />

//           {/* Portal */}
//           <div
//             className="
//               absolute
//               top-[230px]
//               right-[80px]
//               z-20
//             "
//           >
//             <PortalCard />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import {
  Receipt,
  Briefcase,
  CheckSquare,
  FileText,
} from "lucide-react";

import FloatingCard from "./FloatingCard";
import PortalCard from "./PortalCard";
import BackgroundBlobs from "./BackgroundBlobs";

export default function Hero() {
  return (
    <section
      className="
        relative
        overflow-hidden
        min-h-screen
        flex
        items-center
        px-6
        lg:px-20
        bg-[#F7F7FB]
      "
    >
      <BackgroundBlobs />

      <div
        className="
          max-w-7xl
          mx-auto
          grid
          lg:grid-cols-2
          gap-6
          items-center
          w-full
          relative
        "
      >
        {/* LEFT */}
        <div className="relative z-20 -mt-26">
          <h1
            className="
              text-[48px]
              lg:text-[72px]
              leading-[1.08]
              font-light
              tracking-[-2px]
              text-[#6A6890]
              
            "
          >
            A single platform to
            <br />

            
              <b>manage </b>
           
            every part of
            <br />

            your{" "}
            
              <b>legal work</b>
            
          </h1>

          <p
            className="
              mt-7
              max-w-[380px]
              text-[#4B57C3]
              text-[18px]
              leading-8
            "
          >
            Track matters, coordinate schedules,
            manage clients, centralize documents,
            and handle communication — all in one
            system.
          </p>
        </div>

        {/* RIGHT */}
        <div
          className="
            relative
            h-[520px]
            z-10
            -mt-8
          "
        >
          {/* Billing */}
          <FloatingCard
            icon={Receipt}
            label="Billing"
            color="bg-[#2F3BFF]"
            rotation="rotate-[12deg]"
            className="
              absolute
              top-[70px]
              right-[600px]
              z-40
            "
          />

          {/* Matters */}
          <FloatingCard
            icon={Briefcase}
            label="Matters"
            color="bg-[#E67D2D]"
            rotation="-rotate-[12deg]"
            className="
              absolute
              top-[190px]
              left-[300px]
              z-40
            "
          />

          {/* Portal */}
          <div
            className="
              absolute
              top-[180px]
              right-[420px]
              z-30
              scale-110
            "
          >
            <PortalCard />
          </div>

          {/* Tasks */}
          <FloatingCard
            icon={CheckSquare}
            label="Tasks"
            color="bg-[#2D234F]"
            rotation="rotate-0"
            className="
              absolute
              bottom-[130px]
              left-[350px]
              z-40
            "
          />

          {/* Documents */}
          <FloatingCard
            icon={FileText}
            label="Documents"
            color="bg-[#2D234F]"
            rotation="-rotate-[10deg]"
            className="
              absolute
              bottom-[120px]
              right-[300px]
              z-40
            "
          />
        </div>
      </div>
    </section>
  );
}