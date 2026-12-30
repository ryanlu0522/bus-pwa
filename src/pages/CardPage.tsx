
import { useNavigate, useParams } from 'react-router';
import { useEffect, useState } from 'react';

import "./CardPage.css";

export const cities = [
  "Taipei",
  "NewTaipei",
  "Taoyuan",
  "Taichung",
  "Tainan",
  "Kaohsiung",
  "Keelung",
  "Hsinchu",
  "HsinchuCounty",
  "MiaoliCounty",
  "ChanghuaCounty",
  "NantouCounty",
  "YunlinCounty",
  "Chiayi",
  "ChiayiCounty",
  "PingtungCounty",
  "YilanCounty",
  "HualienCounty",
  "TaitungCounty",
  "PenghuCounty",
  "KinmenCounty",
  "LienchiangCounty"
] as const;


interface TdxTokenResponse {
  success: boolean;
  access_token: string;
  error?: string;
}

interface BusStop {
  StopSequence: number;
  StopName: {
    Zh_tw: string;
  };
}

interface BusRoute {
  Direction: number;
  Stops: BusStop[];
}



async function getTdxToken(): Promise<TdxTokenResponse> {

  const response = await fetch("https://businfo-tdx-token-get.cloud.run/");

  if (!response.ok) {
    throw new Error(`Token API Error: ${response.status}`);
  }

  const data: TdxTokenResponse = await response.json();

  if (!data.success || !data.access_token) {
    throw new Error(data.error || "Failed to get TDX token");
  }

  return data;
}

async function getBusRoute(
  city: string,
  busID: string,
  token: string
): Promise<BusRoute[]> {

  const url =
    `https://tdx.transportdata.tw/api/basic/v2/Bus/StopOfRoute/City/${city}/${encodeURIComponent(busID)}?$format=JSON`;

  let response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  // do it again
  if(response.status===401) {
    const tokenData = await getTdxToken();
    token = tokenData.access_token;
    localStorage.setItem("tdx_token", token);

    response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  if (!response.ok) {
    throw new Error(`Bus API Error: ${response.status}`);
  }

  const data: BusRoute[] = await response.json();

  return data;
}



function CardPage() {

  const navigate = useNavigate();
  const { busID } = useParams();

  const [selectedDirection, setSelectedDirection] = useState(0);
  const [routes, setRoutes] = useState<BusRoute[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // // 目前查詢的城市
  // const busCity = "NewTaipei";



  useEffect(() => {

    let cancelled = false;
    async function fetchData() {
      try {
        if (!busID) {
          throw new Error("Missing busID");
        }
        setLoading(true);
        setError("");
        setRoutes([]);
        
        let token = localStorage.getItem("tdx_token");

        if(!token) {
          const tokenData = await getTdxToken();
          token = tokenData.access_token;
          localStorage.setItem("tdx_token", token);
        }

        for (const city of cities) {
          const result = await getBusRoute(
            city,
            busID,
            token
          );
          if (result.length > 0) {
            if (!cancelled) {
              setRoutes(result);
            }
            break;
          }
        }
      } catch (error) {
        if (!cancelled) {
          setError(
            error instanceof Error
              ? error.message
              : String(error)
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      cancelled = true;
    };

  }, [busID]);


  const selectedRoute = routes.find(
    route => route.Direction === selectedDirection
  );


  // ==========================================
  // Render UI
  // ==========================================

  return (

    <main>

      <h1>這是公車 {busID} 的路線圖</h1>

      {/* Loading */}
      {loading && (
        <p>載入公車資料中...</p>
      )}

      {/* Error */}
      {!loading && error && (
        <p>資料取得失敗：{error}</p>
      )}

      {/* Direction Tabs */}
      {!loading && !error && (
        <>
          <div className="direction-tabs">
            <button
              onClick={() => setSelectedDirection(0)}
              className={selectedDirection === 0 ? "active" : ""}
            >
              去程
            </button>

            <button
              onClick={() => setSelectedDirection(1)}
              className={selectedDirection === 1 ? "active" : ""}
            >
              返程
            </button>
          </div>

          {selectedRoute ? (
            <div className="direction-container">
              <div className="direction-panel">
                <p className="route-direction">
                  {selectedRoute.Stops[0]?.StopName.Zh_tw}
                  {" → "}
                  {selectedRoute.Stops[
                    selectedRoute.Stops.length - 1
                  ]?.StopName.Zh_tw}
                </p>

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
        </>
      )}


      {/* 返回首頁 */}
      <button
        className="back-button"
        onClick={() => navigate('/')}
      >
        返回首頁
      </button>
    </main>
  );
}

export default CardPage;
