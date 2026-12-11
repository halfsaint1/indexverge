import React from "react";

const STEPS = [
  {
    title: "It can get in.",
    detail:
      "Plenty of stores block AI crawlers by accident, through Cloudflare or robots.txt. We let the shopping bots in and leave the rest of your security alone.",
  },
  {
    title: "It understands what you sell.",
    detail:
      "We tighten product titles, add sizes, weights, materials and barcodes, and turn customer reviews into plain answers on the page.",
  },
  {
    title: "It recommends you.",
    detail:
      "Every Friday we ask AI 50 real buying questions, count how often you’re named, and match it against orders in your analytics.",
  },
] as const;

const FOUND_ENGINES = [
  { name: "ChatGPT", logo: "chatgpt" },
  { name: "Perplexity", logo: "perplexity" },
  { name: "Google AI Mode", logo: "google" },
  { name: "Gemini", logo: "gemini" },
  { name: "Claude", logo: "claude" },
  { name: "Copilot", logo: "copilot" },
  { name: "Google Shopping", logo: "googleshopping" },
] as const;

export function ThreeStepBand() {
  return (
    <section
      id="how-it-works"
      className="index-dot-grid-ink iv-section relative scroll-mt-16 overflow-x-clip text-white"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <h2 className="iv-h2 max-w-4xl text-white">
          AI can only recommend what it can read. We make your catalog
          readable, then keep it that way.
        </h2>

        <ol className="mt-16 grid grid-cols-1 border-t border-white/25 md:grid-cols-3">
          {STEPS.map((step, idx) => (
            <li
              key={step.title}
              className={`border-b border-white/15 py-10 md:border-b-0 ${
                idx > 0 ? "md:border-l md:pl-10" : ""
              } ${idx < STEPS.length - 1 ? "md:pr-10" : ""}`}
            >
              <p className="text-sm font-medium text-[#A1A1AA]">
                Step {idx + 1}
              </p>
              <h3 className="iv-h3 mt-4 text-white">{step.title}</h3>
              <p className="mt-4 text-[17px] leading-7 text-[#D4D4D8]">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-20">
          <p className="text-sm font-medium text-[#A1A1AA]">
            Where your shoppers ask
          </p>
          <ul className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-5 xl:justify-between xl:gap-x-0">
            {FOUND_ENGINES.map((engine) => (
              <li
                key={engine.name}
                className="flex items-center gap-3 text-xl font-medium leading-7 text-white"
              >
                <EngineLogo name={engine.logo} className="size-6 shrink-0" />
                <span>{engine.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function EngineLogo({
  name,
  className = "size-6",
}: {
  name:
    | "chatgpt"
    | "perplexity"
    | "google"
    | "gemini"
    | "claude"
    | "copilot"
    | "bing"
    | "googleshopping";
  className?: string;
}) {
  switch (name) {
    case "chatgpt":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            fill="#10A37F"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"
          />
        </svg>
      );
    case "perplexity":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            fill="#22B8CF"
            fillRule="nonzero"
            d="M19.785 0v7.272H22.5V17.62h-2.935V24l-7.037-6.194v6.145h-1.091v-6.152L4.392 24v-6.465H1.5V7.188h2.884V0l7.053 6.494V.19h1.09v6.49L19.786 0zm-7.257 9.044v7.319l5.946 5.234V14.44l-5.946-5.397zm-1.099-.08l-5.946 5.398v7.235l5.946-5.234V8.965zm8.136 7.58h1.844V8.349H13.46l6.105 5.54v2.655zm-8.982-8.28H2.59v8.195h1.8v-2.576l6.192-5.62zM5.475 2.476v4.71h5.115l-5.115-4.71zm13.219 0l-5.115 4.71h5.115v-4.71z"
          />
        </svg>
      );
    case "google":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#EA4335"
          />
        </svg>
      );
    case "gemini":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient
              id="gemini-grad-green"
              x1="7"
              x2="11"
              y1="15.5"
              y2="12"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#08B962" />
              <stop offset="1" stopColor="#08B962" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="gemini-grad-red"
              x1="8"
              x2="11.5"
              y1="5.5"
              y2="11"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#F94543" />
              <stop offset="1" stopColor="#F94543" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="gemini-grad-yellow"
              x1="3.5"
              x2="17.5"
              y1="13.5"
              y2="12"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FABC12" />
              <stop offset=".46" stopColor="#FABC12" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"
            fill="#3186FF"
          />
          <path
            d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"
            fill="url(#gemini-grad-green)"
          />
          <path
            d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"
            fill="url(#gemini-grad-red)"
          />
          <path
            d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"
            fill="url(#gemini-grad-yellow)"
          />
        </svg>
      );
    case "claude":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            fill="#D97757"
            fillRule="nonzero"
            d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"
          />
        </svg>
      );
    case "copilot":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <defs>
            <radialGradient
              id="copilot-grad-0"
              cx="0"
              cy="0"
              r="1"
              gradientTransform="matrix(-9.77133 19.8405 38.9403 15.7727 12.674 0.587)"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset=".25" stopColor="#109df2" />
              <stop offset=".72" stopColor="#aad445" />
              <stop offset=".97" stopColor="#ffd400" />
            </radialGradient>
            <linearGradient
              id="copilot-grad-1"
              x1="8.275"
              x2="8.177"
              y1="0.534"
              y2="17.776"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#3dcbff" />
              <stop offset=".25" stopColor="#0588f7" stopOpacity="0" />
            </linearGradient>
            <radialGradient
              id="copilot-grad-2"
              cx="0"
              cy="0"
              r="1"
              gradientTransform="matrix(-9.94414 20.7959 24.6537 12.5336 21.948 4.756)"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset=".07" stopColor="#8c48ff" />
              <stop offset=".5" stopColor="#f2598a" />
              <stop offset=".9" stopColor="#ffb152" />
            </radialGradient>
            <linearGradient
              id="copilot-grad-3"
              x1="15.839"
              x2="15.829"
              y1="5.211"
              y2="9.907"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset=".06" stopColor="#f8adfa" />
              <stop offset=".71" stopColor="#a86edd" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M16.295 5.29l-0.242 0.986h-2.32c-1.721 0-3.22 1.197-3.638 2.902l-2.101 8.593H3.798c-2.44 0-4.229-2.342-3.637-4.761l2.106-8.612c0.557-2.274 2.556-3.87 4.85-3.87h5.54c2.44 0 4.23 2.343 3.638 4.761"
            fill="url(#copilot-grad-0)"
          />
          <path
            d="M16.295 5.29l-0.242 0.986h-2.32c-1.721 0-3.22 1.197-3.638 2.902l-2.101 8.593H3.798c-2.44 0-4.229-2.342-3.637-4.761l2.106-8.612c0.557-2.274 2.556-3.87 4.85-3.87h5.54c2.44 0 4.23 2.343 3.638 4.761"
            fill="url(#copilot-grad-1)"
          />
          <path
            d="M7.752 18.758l0.242-0.986h2.321c1.72 0 3.22-1.197 3.637-2.903l2.102-8.593h4.196c2.439 0 4.228 2.343 3.637 4.762l-2.107 8.611c-0.556 2.274-2.555 3.87-4.85 3.87h-5.54c-2.44 0-4.229-2.342-3.638-4.761"
            fill="url(#copilot-grad-2)"
          />
          <path
            d="M7.752 18.758l0.242-0.986h2.321c1.72 0 3.22-1.197 3.637-2.903l2.102-8.593h4.196c2.439 0 4.228 2.343 3.637 4.762l-2.107 8.611c-0.556 2.274-2.555 3.87-4.85 3.87h-5.54c-2.44 0-4.229-2.342-3.638-4.761"
            fill="url(#copilot-grad-3)"
          />
        </svg>
      );
    case "bing":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient
              id="bing-grad"
              x1="4"
              y1="1"
              x2="19"
              y2="22"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#28B5F5" />
              <stop offset="1" stopColor="#0078D4" />
            </linearGradient>
          </defs>
          <path
            fill="url(#bing-grad)"
            d="M4.842.005a.966.966 0 01.604.142l2.62 1.813c.369.256.492.352.637.496.471.47.752 1.09.797 1.765l.008.847.003 1.441.004 13.002.144-.094 7.015-4.353.015.003.029.01c-.398-.17-.893-.339-1.655-.566l-.484-.146c-.584-.18-.71-.238-.921-.38a2.009 2.009 0 01-.37-.312 2.172 2.172 0 01-.41-.592L11.32 9.063c-.166-.444-.166-.49-.156-.63a.92.92 0 01.806-.864l.094-.01c.044-.005.22.023.29.044l.052.021c.06.026.16.075.313.154l3.63 1.908a6.626 6.626 0 013.292 4.531c.194.99.159 2.037-.102 3.012-.216.805-.639 1.694-1.054 2.213l-.08.099-.047.05c-.01.01-.013.01-.01.002l.043-.074-.072.114c-.011.031-.233.28-.38.425l-.17.161c-.22.202-.431.36-.832.62L13.544 23c-.941.6-1.86.912-2.913.992-.23.018-.854.008-1.074-.017a6.31 6.31 0 01-1.658-.412c-1.854-.738-3.223-2.288-3.705-4.195a8.077 8.077 0 01-.121-.57l-.046-.325a1.123 1.123 0 01-.014-.168l-.006-.029L4 11.617 4.01.866a.981.981 0 01.007-.111.943.943 0 01.825-.75z"
          />
        </svg>
      );
    case "googleshopping":
      return (
        <svg viewBox="0 0 512 512" className={className} fill="none" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M424 176H344V120C344 71.4 304.6 32 256 32S168 71.4 168 120v56H88c-22.1 0-40 17.9-40 40v216c0 22.1 17.9 40 40 40h336c22.1 0 40-17.9 40-40V216c0-22.1-17.9-40-40-40zm-224-56c0-30.9 25.1-56 56-56s56 25.1 56 56v56H200v-56zm224 296H88V216h80v36c0 8.8 7.2 16 16 16s16-7.2 16-16v-36h144v36c0 8.8 7.2 16 16 16s16-7.2 16-16v-36h80v256z"
          />
          <path
            fill="#34A853"
            d="M256 280c-35.3 0-64 28.7-64 64h32c0-17.7 14.3-32 32-32s32 14.3 32 32h32c0-35.3-28.7-64-64-64z"
          />
          <path fill="#FBBC04" d="M128 240h256v32H128z" />
          <path fill="#EA4335" d="M128 240v32h32v-32z" />
        </svg>
      );
  }
}
