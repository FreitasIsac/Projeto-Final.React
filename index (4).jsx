import './Footer.css'

export default function Footer({ companyName = 'AlphaTech', year = new Date().getFullYear() }) {
  return (
    <footer>
      <div className="container">
        <p>&copy; {year} {companyName} Digital Ltda. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
