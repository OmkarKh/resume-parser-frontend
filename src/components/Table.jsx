

function Table({ parsedPDF }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Full Name</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>LinkedIn</th>
          <th>GitHub</th>
        </tr>
      </thead>
      <tbody>
        {parsedPDF.map(({ status, value, reason }) =>
          status === "rejected" ? <tr><td colSpan={"7"}>{reason}</td></tr> :
            <tr>
              <td>{value.fullName}</td>
              <td>{value.firstName}</td>
              <td>{value.lastName}</td>
              <td>{value.fullEmail}</td>
              <td>{value.phoneNumber}</td>
              <td>{value.linkedInLink}</td>
              <td>{value.gitHubLink}</td >
            </tr >)}
      </tbody >
    </table >
  )
}

export default Table