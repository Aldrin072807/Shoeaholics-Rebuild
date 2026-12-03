function TeamCard({ member }) {
  return (
    <div className="col-12 col-md-4 mb-4">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img
          src={member.imageUrl}
          alt={member.fullName}
          className="rounded-circle mx-auto mb-3 object-fit-cover"
          style={{ width: "120px", height: "120px" }}
        />
        <div className="card-body">
          <h5 className="card-title fw-bold mb-1">{member.fullName}</h5>
          <p className="text-success small fw-semibold text-uppercase mb-3">
            {member.role}
          </p>
          <p className="card-text text-muted small">{member.bio}</p>
        </div>
      </div>
    </div>
  );
}

export default TeamCard;