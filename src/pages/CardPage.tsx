
import { useNavigate } from 'react-router'
import { useParams } from 'react-router'

function CardPage() {
  const navigate = useNavigate()
  const { busID } = useParams()

  return (
    <main>
      <h1>這是公車 {busID} 的路線圖</h1>
      <p>這裡未來可以顯示附近的公車站牌。</p>

      <button onClick={() => navigate('/')}>
        返回首頁
      </button>
    </main>
  )
}

export default CardPage
