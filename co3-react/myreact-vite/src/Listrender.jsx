function Listrender() {
  const users = ["charan", "vishnu", "harsha","nithin"];
  return (
    <ul>
      {users.map((user, index) => (
        <li key={index}>{user}</li>
      ))}
    </ul>
  );
}
export default Listrender;