interface FacultyCardProps {
  faculty: {
    id: number;
    name: string;
    designation: string;
    subject?: string;
    qualification?: string;
    experience?: string;
    email?: string;
    photo?: string;
    bio?: string;
  };
}

export default function FacultyCard({ faculty }: FacultyCardProps) {
  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition overflow-hidden border">
      <div className="h-72 bg-gradient-to-br from-[#741C32] to-[#0f3a19] flex items-center justify-center">
        {faculty.photo ? (
          <img
            src={faculty.photo}
            alt={faculty.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-white text-7xl">👨‍🏫</div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-[#741C32]">
          {faculty.name}
        </h3>

        <p className="text-gray-500 mt-1">
          {faculty.designation}
        </p>

        <div className="mt-6 space-y-3">

          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Subject</span>
            <span>{faculty.subject || "-"}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Qualification</span>
            <span>{faculty.qualification || "-"}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Experience</span>
            <span>{faculty.experience || "-"}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Email</span>
            <span className="text-sm break-all">
              {faculty.email || "-"}
            </span>
          </div>

        </div>

        <div className="mt-6">
          <h4 className="font-semibold text-[#741C32] mb-2">
            About
          </h4>

          <p className="text-gray-600 text-sm leading-7">
            {faculty.bio || "No profile available."}
          </p>
        </div>
      </div>
    </div>
  );
}