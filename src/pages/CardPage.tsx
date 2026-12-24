
import { useNavigate, useParams } from 'react-router';
import { useState } from 'react';

import data from "./706_stops.json";
import "./CardPage.css";

function CardPage() {
  const navigate = useNavigate();
  const { busID } = useParams();

  // 目前選擇的公車行駛方向
  const [selectedDirection, setSelectedDirection] = useState(0);

  // 根據選擇的方向取得路線資料
  const selectedRoute = data.find(
    route => route.Direction === selectedDirection
  );

  return (
    <main>
      <h1>這是公車 {busID} 的路線圖</h1>

      {/* Direction Tabs */}
      <div className="direction-tabs">
        <button
          onClick={() => setSelectedDirection(0)}
          className={selectedDirection === 0 ? "active" : ""}
        >
          Direction 0
        </button>

        <button
          onClick={() => setSelectedDirection(1)}
          className={selectedDirection === 1 ? "active" : ""}
        >
          Direction 1
        </button>
      </div>

      {/* Selected Route */}
      {selectedRoute ? (
        <div className="direction-container">
          <div className="direction-panel">

            <h2>Direction {selectedRoute.Direction}</h2>

            {/* 起點 → 終點 */}
            <p className="route-direction">
              {selectedRoute.Stops[0]?.StopName.Zh_tw}
              {" → "}
              {selectedRoute.Stops[
                selectedRoute.Stops.length - 1
              ]?.StopName.Zh_tw}
            </p>

            {/* 站牌清單 */}
            <div className="stop-list">
              {selectedRoute.Stops.map(stop => (
                <div
                  key={stop.StopSequence}
                  className="stop-card"
                >
                  <span className="stop-sequence">
                    {stop.StopSequence}
                  </span>

                  <span className="stop-name">
                    {stop.StopName.Zh_tw}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>
      ) : (
        <p>找不到此方向的路線資料。</p>
      )}

      {/* 返回首頁 */}
      <button onClick={() => navigate('/')}>
        返回首頁
      </button>
    </main>
  );
}

export default CardPage;
