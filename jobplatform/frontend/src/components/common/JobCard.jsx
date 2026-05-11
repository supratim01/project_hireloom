import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, Clock, DollarSign, Bookmark, Zap, Calendar } from "lucide-react";

const JobCard = ({ job, onSave, isSaved, showMatch }) => {
  const navigate = useNavigate();
  const fmt = (n) =>
    n
      ? new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 0,
        }).format(n)
      : null;
  const salary =
    job.salaryRange?.min && job.salaryRange?.max
      ? fmt(job.salaryRange.min) + " - " + fmt(job.salaryRange.max)
      : job.salaryRange?.min
        ? fmt(job.salaryRange.min) + "+"
        : null;

  return (
    <div
      className="card hover:shadow-md transition-shadow group"
      onClick={() => navigate("/employee/jobs/" + job._id)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <Link
              to={"/employee/jobs/" + job._id}
              className="text-base font-semibold text-gray-900 hover:text-blue-600 transition-colors line-clamp-1"
              onClick={(e) => e.stopPropagation()}
            >
              {job.title}
            </Link>
            {showMatch && job.matchScore > 0 && (
              <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">
                <Zap className="w-3 h-3" /> {job.matchScore}% match
              </span>
            )}
          </div>
          <p className="text-sm font-medium text-blue-600 mb-2">
            {job.companyName}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 mb-3">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {job.location}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {job.employmentType}
            </span>
            {/* <span className="flex items-center gap-1">
              <Zap className="w-3 h-3" />
              {job.experienceRequired || 0} Years Exp
            </span> */}
            {salary && (
              <span className="flex items-center gap-1">{salary}</span>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(job.skills || []).slice(0, 5).map((s) => (
              <span key={s} className="badge badge-blue">
                {s}
              </span>
            ))}
            {job.skills?.length > 5 && (
              <span className="badge badge-gray">+{job.skills.length - 5}</span>
            )}
          </div>
        </div>
        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <span
            className={`badge ${job.workMode === "Remote" ? "badge-green" : job.workMode === "Hybrid" ? "badge-purple" : "badge-gray"}`}
          >
            {job.workMode}
          </span>
          {onSave && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSave(job._id);
              }}
              className={`p-1.5 rounded-lg transition-colors ${isSaved ? "text-blue-600 bg-blue-50" : "text-gray-400 hover:text-gray-600 hover:bg-gray-100"}`}
            >
              <Bookmark
                className="w-4 h-4"
                fill={isSaved ? "currentColor" : "none"}
              />
            </button>
          )}
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-gray-400">
          {new Date(job.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
        <span
          className={`badge ${job.status === "Active" ? "badge-green" : "badge-gray"}`}
        >
          {job.status}
        </span>
      </div>
    </div>
  );
};
export default JobCard;
