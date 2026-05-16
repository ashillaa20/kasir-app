import React from "react";
import { Modal, Button, Table } from "react-bootstrap";
import { numberWithCommas } from "../utils/utils";

const ReceiptModal = ({
  show,
  handleClose,
  keranjangs,
  totalBayar,
  submitTotalBayar,
}) => {
  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>Konfirmasi Pembayaran</Modal.Title>
      </Modal.Header>

      <Modal.Body className="receipt-modal-body">
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>#</th>
              <th>Produk</th>
              <th>Jumlah</th>
              <th className="text-right">Harga</th>
              <th className="text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {keranjangs.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.product.nama}</td>
                <td>{item.jumlah}</td>
                <td className="text-right">
                  Rp. {numberWithCommas(item.product.harga)}
                </td>
                <td className="text-right">
                  Rp. {numberWithCommas(item.total_harga)}
                </td>
              </tr>
            ))}
            <tr>
              <td colSpan="4" className="text-right">
                <strong>Total Harga:</strong>
              </td>
              <td className="text-right">
                <strong>Rp. {numberWithCommas(totalBayar)}</strong>
              </td>
            </tr>
          </tbody>
        </Table>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Batal
        </Button>
        <Button variant="primary" onClick={() => submitTotalBayar(totalBayar)}>
          Lanjutkan
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ReceiptModal;
