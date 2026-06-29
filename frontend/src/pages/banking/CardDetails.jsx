import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import {
  FaCreditCard,
  FaSnowflake,
  FaLock,
  FaGlobe,
  FaMoneyBillWave,
} from "react-icons/fa";
import "./Cards.css";

function CardDetails() {
  const { id } = useParams();

  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCard = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/cards/details/${id}`
      );

      setCard(res.data.card);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCard();
  }, []);

  const toggleFreeze = async () => {
    if (card.status === "Active") {
      await axios.put(
        `http://localhost:5000/api/cards/freeze/${card._id}`
      );
    } else {
      await axios.put(
        `http://localhost:5000/api/cards/unfreeze/${card._id}`
      );
    }

    fetchCard();
  };

  if (loading)
    return (
      <Layout>
        <h2>Loading...</h2>
      </Layout>
    );

  return (
    <Layout>
      <div className="cards-page">
        <div className="cards-header">
          <div>
            <h1>Card Details</h1>
            <p>Manage your banking card.</p>
          </div>
        </div>

        <div className="card-details-container">

          <div
            className={`bank-card ${
              card.status === "Frozen" ? "frozen" : ""
            }`}
          >
            <div className="bank-card-top">
              <span>{card.type}</span>
              <FaCreditCard />
            </div>

            <h2>
              **** **** **** {card.cardNumber.slice(-4)}
            </h2>

            <div className="bank-card-bottom">
              <div>
                <p>Holder</p>
                <h4>{card.cardHolder}</h4>
              </div>

              <div>
                <p>Expiry</p>
                <h4>{card.expiryDate}</h4>
              </div>
            </div>
          </div>

          <div className="details-grid">

            <div className="detail-card">
              <FaMoneyBillWave />
              <h3>Balance</h3>
              <p>
                {card.currency}{" "}
                {Number(card.balance).toLocaleString()}
              </p>
            </div>

            <div className="detail-card">
              <FaSnowflake />
              <h3>Status</h3>
              <p>{card.status}</p>
            </div>

            <div className="detail-card">
              <FaGlobe />
              <h3>Online Payments</h3>
              <p>
                {card.onlinePaymentsEnabled
                  ? "Enabled"
                  : "Disabled"}
              </p>
            </div>

            <div className="detail-card">
              <FaLock />
              <h3>Daily Limit</h3>
              <p>
                {card.currency}{" "}
                {Number(
                  card.spendingLimit
                ).toLocaleString()}
              </p>
            </div>

          </div>

          <button
            className="freeze-btn"
            onClick={toggleFreeze}
          >
            {card.status === "Active"
              ? "Freeze Card"
              : "Unfreeze Card"}
          </button>

        </div>
      </div>
    </Layout>
  );
}

export default CardDetails;