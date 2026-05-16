import React, { Component } from "react";
import { Row, Col, Container } from "react-bootstrap";
import { Hasil, ListCategories, Menus } from "../Components";
import { API_URL } from "../utils/constants";
import axios from "axios";
import swal from "sweetalert";

export default class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      menus: [],
      categoriYangDipilih: "Makanan",
      keranjangs: [],
    };
  }

  fetchMenus = (category) => {
    axios
      .get(`${API_URL}products?category.nama=${category}`)
      .then((res) => {
        this.setState({ menus: res.data });
      })
      .catch((error) => {
        console.error("Error loading menus:", error);
      });
  };

  fetchKeranjangs = () => {
    axios
      .get(`${API_URL}keranjangs`)
      .then((res) => {
        this.setState({ keranjangs: res.data });
      })
      .catch((error) => {
        console.error("Error loading keranjangs:", error);
      });
  };

  componentDidMount() {
    this.fetchMenus(this.state.categoriYangDipilih);
    this.fetchKeranjangs();
  }

  changeCategory = (value) => {
    this.setState({ categoriYangDipilih: value }, () => {
      this.fetchMenus(value);
    });
  };

  masukKeranjang = (product) => {
    axios
      .get(`${API_URL}keranjangs?product.id=${product.id}`)
      .then((res) => {
        const exists = res.data[0];
        const payload = {
          jumlah: exists ? exists.jumlah + 1 : 1,
          total_harga: exists
            ? exists.total_harga + product.harga
            : product.harga,
          product,
        };

        const request = exists
          ? axios.put(`${API_URL}keranjangs/${exists.id}`, payload)
          : axios.post(`${API_URL}keranjangs`, payload);

        request
          .then(() => {
            swal({
              title: "Sukses Masuk Keranjang",
              text: `Sukses Masuk Keranjang ${product.nama}`,
              icon: "success",
              button: false,
              timer: 1500,
            });
            // re‑fetch cart only once here
            this.fetchKeranjangs();
          })
          .catch((error) => {
            console.error("Error updating keranjang:", error);
          });
      })
      .catch((error) => {
        console.error("Error checking keranjang:", error);
      });
  };

  render() {
    const { menus, categoriYangDipilih, keranjangs } = this.state;

    return (
      <div className="mt-3">
        <Container fluid>
          <Row>
            <ListCategories
              changeCategory={this.changeCategory}
              categoriYangDipilih={categoriYangDipilih}
            />
            <Col className="mt-3 middle-column">
              <h4>
                <strong>Daftar Produk</strong>
              </h4>
              <hr />
              <Row className="g-4">
                {menus.map((menu) => (
                  <Menus
                    key={menu.id}
                    menu={menu}
                    masukKeranjang={this.masukKeranjang}
                  />
                ))}
              </Row>
            </Col>
            <Hasil
              keranjangs={keranjangs}
              {...this.props}
              fetchKeranjangs={this.fetchKeranjangs}
            />
          </Row>
        </Container>
      </div>
    );
  }
}
