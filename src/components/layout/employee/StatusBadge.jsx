function StatusBadge({ status }) {

  return (

    <span
      className={
        status === "Active"
          ? "status active"
          : "status inactive"
      }
    >

      {status}

    </span>

  );

}

export default StatusBadge;