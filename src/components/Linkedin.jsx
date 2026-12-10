import { FaLinkedin } from "react-icons/fa";

const LinkedInSection = () => {
  return (
    <section className="py-16 px-6 bg-slate-900 text-white">
      <div className="max-w-5xl mx-auto text-center">

        <FaLinkedin className="text-5xl text-blue-500 mx-auto mb-5" />

        <h2 className="text-3xl font-bold mb-4">
          Stay Connected With SSEB
        </h2>

        <p className="text-slate-300 max-w-2xl mx-auto mb-8">
          Follow Sree Saravana Engineering Bhavani Pvt. Ltd.
          on LinkedIn for company updates, business developments
          and industry insights.
        </p>

        <a
          href="https://www.linkedin.com/company/sseb-india/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3
          bg-blue-600 hover:bg-blue-700
          px-7 py-3 rounded-lg font-semibold transition"
        >
          <FaLinkedin />
          Follow SSEB on LinkedIn
        </a>

      </div>
    </section>
  );
};

export default LinkedInSection;