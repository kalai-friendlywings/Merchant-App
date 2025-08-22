import React, { useEffect, useState } from 'react';
import { Card, Container, Table, Badge } from 'react-bootstrap';
import api from '../../services/api';

const statusVariant = {
  PENDING: 'warning',
  SCHEDULED: 'info',
  COMPLETED: 'success',
  CANCELLED: 'secondary',
};

const Pickups = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/');
        if (mounted) setOrders(data);
      } catch (e) {
        console.error('Failed to fetch orders', e);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchOrders();
    return () => { mounted = false; };
  }, []);

  return (
    <Container fluid className="p-4">
      <h4 className="mb-4">Orders / Pickups</h4>
      <Card className="border-0 shadow-sm">
        <Card.Body>
          {loading ? (
            <div>Loading orders...</div>
          ) : (
            <Table responsive hover className="align-middle mb-0">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Customer</th>
                  <th>Pickup</th>
                  <th>Status</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center text-muted">No orders yet</td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>
                        <div className="fw-semibold">{order.customer_name}</div>
                        <div className="text-muted" style={{ fontSize: '0.85rem' }}>{order.customer_phone}</div>
                      </td>
                      <td>{order.pickup_datetime ? new Date(order.pickup_datetime).toLocaleString() : '-'}</td>
                      <td>
                        <Badge bg={statusVariant[order.status] || 'secondary'}>
                          {order.status}
                        </Badge>
                      </td>
                      <td>₹ {Number(order.total_amount).toFixed(2)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Pickups;
