export default function RoleSwitcher({ currentRole, setRole }) {
  return (
    <select value={currentRole} onChange={(e) => setRole(e.target.value)}>
      <option value="designer">Designer</option>
      <option value="reviewer">Reviewer</option>
      <option value="pm">Product Manager</option>
      <option value="developer">Developer</option>
    </select>
  );
}
