import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Layout from "../../components/layout/Layout";
import {
  FaCreditCard,
  FaPlus,
  FaEye,
  FaSnowflake,
  FaTrash,
  FaSyncAlt,
} from "react-icons/fa";
import "./Cards.css";

function Cards() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCards = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `http://localhost:5000/api/cards/${user._id}`
      );

      setCards(response.data.cards || []);
    } catch (error) {
      console.log("Cards error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user._id) {
      fetchCards();
    }
  }, []);

  const freezeCard = async (cardId) => {
    await axios.put(`http://localhost:5000/api/cards/freeze/${cardId}`);
    fetchCards();
  };

  const unfreezeCard = async (cardId) => {
    await axios.put(`http://localhost:5000/api/cards/unfreeze/${cardId}`);
    fetchCards();
  };

  const deleteCard = async (cardId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this card?");

    if (!confirmDelete) return;

    await axios.delete(`http://localhost:5000/api/cards/${cardId}`);
    fetchCards();
  };

  const hideCardNumber = (number) => {
    return `**** **** **** ${number.slice(-4)}`;
  };

  return (
    <Layout>
      <div className="cards-page">
        <div className="cards-header">
          <div>
            <h1>My Cards</h1>
            <p>Manage your virtual and physical cards.</p>
          </div>

          <div className="cards-header-actions">
            <button onClick={fetchCards}>
              <FaSyncAlt />
              Refresh
            </button>

            <Link to="/add-card">
              <FaPlus />
              Add Card
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="cards-loading">Loading cards...</div>
        ) : cards.length === 0 ? (
          <div className="cards-empty">
            <FaCreditCard />
            <h2>No cards found</h2>
            <p>Add your first card to start managing payments.</p>
            <Link to="/add-card">Add New Card</Link>
          </div>
        ) : (
          <div className="cards-grid">
            {cards.map((card) => (
              <div className="card-wrapper" key={card._id}>
                <div
                  className={`bank-card ${
                    card.status === "Frozen" ? "frozen" : ""
                  }`}
                >
                  <div className="bank-card-top">
                    <span>{card.type}</span>
                    <FaCreditCard />
                  </div>

                  <h2>{hideCardNumber(card.cardNumber)}</h2>

                  <div className="bank-card-bottom">
                    <div>
                      <p>Card Holder</p>
                      <h4>{card.cardHolder}</h4>
                    </div>

                    <div>
                      <p>Valid Thru</p>
                      <h4>{card.expiryDate}</h4>
                    </div>
                  </div>
                </div>

                <div className="card-details-box">
                  <div>
                    <p>Balance</p>
                    <h3>{card.currency} {Number(card.balance).toLocaleString()}</h3>
                  </div>

                  <div>
                    <p>Status</p>
                    <span className={card.status === "Active" ? "active" : "frozen"}>
                      {card.status}
                    </span>
                  </div>
                </div>

                <div className="card-actions">
                  <Link to={`/cards/${card._id}`}>
                    <FaEye />
                    Details
                  </Link>

                  {card.status === "Active" ? (
                    <button onClick={() => freezeCard(card._id)}>
                      <FaSnowflake />
                      Freeze
                    </button>
                  ) : (
                    <button onClick={() => unfreezeCard(card._id)}>
                      <FaSnowflake />
                      Unfreeze
                    </button>
                  )}

                  <button className="delete" onClick={() => deleteCard(card._id)}>
                    <FaTrash />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Cards;