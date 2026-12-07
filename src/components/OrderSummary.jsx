import { formatKip } from "../data.js"; // use formatKip(n) for prices

// CHECKPOINT 4 — show the customer what they ordered.
// `order` looks like: { customer: { fullName, phone, ... }, items: [...], total }
// Show at least: a thank-you with the name, the items, delivery choice, and the grand total.
function OrderSummary({ order, onBackToShop }) {
  console.log("DOLLLLLLLLLL>>>", order);
 
  if (!order.customer) return;
  
  const { fullName, email, phone,province,delivery,payment} = order.customer;
  const {items, total} = order;
  return (
    <div className="summary" data-testid="summary">
      <div className="summary">✔</div>
      <h2 className="checkout-title">ສັ່ງຊື້ສຳເລັດ · Order placed</h2>
      <p className="muted">ຂອບໃຈ {fullName}! ນີ້ແມ່ນສິ່ງທີ່ທ່ານສັ່ງ:</p>

      <ul className="cart-list">
        {items.map(item => (
          <li key={item.id} className="cart-item">
          <span className="emoji">{item.emoji}</span>
          <div className="info">
            <div className="name">{item.name} x {item.qty}</div>
            <div className="line">{formatKip(item.price)}</div>
          </div>
        </li>
        ))}

      </ul>

      <div className="summary-list">
      <dt>ເບີ:</dt><dd>{phone}</dd>
      {email && (
        <>
      <dt>ອີເມວ</dt><dd>{email}</dd>
      </>
      )}
      <dt>ແຂວງ</dt><dd>{province}</dd>
      <dt>ການຮັບສິນຄ້າ:</dt><dd>{order.customer.delivery === "pickup"
        ? "ຮັບສິນຄ້າທີ່ຮ້ານ" : "ສົ່ງໄປທີ່ບ້ານ"}</dd>
      <dt>ວິທີຊຳລະ</dt><dd>{order.customer.payment === "ສົດ" ? "ສົດ" : "ເງິນໂອນ"}</dd>

      </div>
      <div className="total">
        <span>ລວມທັ້ງໝົດ</span>
        <b>{formatKip(total)}</b>
      </div>

            <button className="submit-btn" onClick={onBackToShop}>← ກັບໄປຮ້ານ</button>
    </div>
  );
}

export default OrderSummary;
