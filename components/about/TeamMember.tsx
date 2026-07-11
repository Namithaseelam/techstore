import Image from "next/image";

interface TeamMemberProps {
  image: string;
  name: string;
  designation: string;
}

export default function TeamMember({
  image,
  name,
  designation,
}: TeamMemberProps) {
  return (
    <div className="col-md-6 col-lg-3 mb-4">
      <div className="card border-0 shadow-sm text-center h-100">
        <Image
          src={image}
          alt={name}
          width={250}
          height={250}
          className="card-img-top"
          style={{
            width: "100%",
            height: "260px",
            objectFit: "cover",
          }}
        />

        <div className="card-body">
          <h5 className="fw-bold">{name}</h5>

          <p className="text-muted mb-0">{designation}</p>
        </div>
      </div>
    </div>
  );
}
