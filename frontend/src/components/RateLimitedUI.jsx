import { ZapIcon } from "lucide-react";

const RateLimitedUI = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="bg-primary/10 border border-primary/30 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row items-center p-6 gap-6">
          
          {/* Icon */}
          <div className="flex-shrink-0 bg-primary/20 p-4 rounded-full">
            <ZapIcon className="size-10 text-primary" />
          </div>

          {/* Text */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold mb-2">
              Rate Limit Reached
            </h3>
            <p className="text-base-content mb-1">
              You’ve made too many requests in a short time.
            </p>
            <p className="text-sm text-base-content/70">
              Please wait a few seconds and try again.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RateLimitedUI;
