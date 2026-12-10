export default function ProfileFooter({ pageNumber, totalPages }) {
  return (
    <footer className="profile-page-footer">
      <span>ENGINEERING · EXPERIENCE · EXCELLENCE</span>
      <span>{String(pageNumber).padStart(2, '0')} / {totalPages}</span>
    </footer>
  )
}
