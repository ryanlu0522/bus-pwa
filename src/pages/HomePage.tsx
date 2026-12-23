
import { useNavigate } from 'react-router'

function HomePage() {
  const navigate = useNavigate()

  return (
    <main>
      <div>
        <h1>公車資訊查詢</h1>
        <button>
          查詢附近站牌
        </button>
        <p>revision: 6</p>
        <p>pass busID from HomePage to CardPage</p>
      </div>

      <div className="card-container">
        <div className="card"
          onClick={() => navigate('/cardpage/706')}>
          <h2>公車1</h2>
          <p>706</p>
        </div>

        <div className="card"
          onClick={() => navigate('/cardpage/311')}>
          <h2>公車2</h2>
          <p>311</p>
        </div>

        <div className="card"
          onClick={() => navigate('/cardpage/綠2右')}>
          <h2>公車3</h2>
          <p>綠2右</p>
        </div>
      </div>
    </main>
  )
}

export default HomePage
