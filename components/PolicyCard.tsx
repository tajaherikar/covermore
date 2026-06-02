import { Policy } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface PolicyCardProps {
  policy: Policy;
}

export default function PolicyCard({ policy }: PolicyCardProps) {
  const isAnnual = policy.type === "Annual";
  const destination = policy.destinations.map((d) => d.name).join(", ");
  const planLabel = isAnnual ? "Annual Multi-trip" : policy.planName;

  return (
    <article className="bg-white rounded-2xl p-8">
      {/* Two-panel layout: content on left, buttons on right */}
      <div className="flex gap-6">
        {/* Left: heading + details + links */}
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl text-gray-900">
            <span className="block sm:inline font-bold text-brand-blue">Policy number:</span>
            <span className="block sm:inline font-normal sm:ml-2">{policy.policyNumber}</span>
          </h2>

          {/* Details: single column on mobile, two columns with divider on sm+ */}
          <div className="mt-6 flex flex-col sm:flex-row text-base text-gray-900">
            {/* Left column */}
            <div className="flex flex-col gap-2">
              <div>
                <span className="font-bold">Destination:</span>{" "}
                {destination}
              </div>
              {isAnnual ? (
                <>
                  <div>
                    <span className="font-bold">Policy start date:</span>{" "}
                    {formatDate(policy.policyStart)}
                  </div>
                  <div>
                    <span className="font-bold">
                      Maximum trip duration:
                    </span>{" "}
                    Up to {policy.maxTripDuration} days
                  </div>
                </>
              ) : (
                <div>
                  <span className="font-bold">Travel date:</span>{" "}
                  {formatDate(policy.policyStart)} -{" "}
                  {formatDate(policy.policyEnd)}
                </div>
              )}
            </div>

            {/* Vertical divider – desktop only */}
            <div className="hidden sm:block w-px bg-gray-200 mx-6 self-stretch" />

            {/* Right column */}
            <div className="flex flex-col gap-2 mt-2 sm:mt-0">
              <div>
                <span className="font-bold">Plan:</span> {planLabel}
              </div>
              <div>
                <span className="font-bold">Excess:</span> ${policy.excess}
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="mt-6 flex gap-4 text-xs">
            <a
              href="#pds"
              className="flex items-center gap-1 text-gray-900 underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              <ExternalLinkIcon />
              View PDS
            </a>
            <a
              href="#coi"
              className="flex items-center gap-1 text-gray-900 underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              <ExternalLinkIcon />
              Certificate of Insurance
            </a>
          </div>
        </div>

        {/* Right: CTA buttons – hidden on mobile */}
        <div className="hidden sm:flex flex-col gap-3 shrink-0">
          <a
            href="#make-a-claim"
            className="rounded-full border-2 border-brand-blue bg-brand-yellow px-6 py-2.5 text-sm font-semibold text-brand-blue text-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            Make a claim
          </a>
          <a
            href="#manage-my-policy"
            className="rounded-full border-2 border-brand-blue bg-white px-6 py-2.5 text-sm font-semibold text-brand-blue text-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            Manage my policy
          </a>
        </div>
      </div>

      {/* CTA buttons – shown only on mobile */}
      <div className="mt-4 flex flex-col gap-3 sm:hidden">
        <a
          href="#make-a-claim"
          className="w-full rounded-full border-2 border-brand-blue bg-brand-yellow py-3 text-sm font-semibold text-brand-blue text-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          Make a claim
        </a>
        <a
          href="#manage-my-policy"
          className="w-full rounded-full border-2 border-brand-blue bg-white py-3 text-sm font-semibold text-brand-blue text-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          Manage my policy
        </a>
      </div>
    </article>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}
