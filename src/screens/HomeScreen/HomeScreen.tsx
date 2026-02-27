import React, { useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { TitleComponent } from '../../components/TitleComponent';
import { BodyComponent } from '../../components/BodyComponent';
import { CardProductComponent } from './components/CardProductComponent';
import Icon from '@expo/vector-icons/MaterialIcons';
import { SECONDARY_COLOR } from '../../commons/constants';
import { stylesGlobal } from '../../theme/appTheme';
import { ModalCartComponent } from './components/ModalCartComponent';

export interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
    pathImage: string;
}

export interface Cart {
    id: number;
    name: string;
    price: number;
    quantity: number;
    total: number;
}

export const HomeScreen = () => {

    const products: Product[] = [
        { id: 1, name: 'Funda de arroz', price: 2.00, stock: 5, pathImage: 'https://www.pronacafoodservice.com/wp-content/uploads/2018/06/8275-arroz-blanco-vitaminas.jpg' },
        { id: 2, name: 'Funda de azucar', price: 1.50, stock: 4, pathImage: 'https://tienda.propieta.ec/wp-content/uploads/2021/03/azucar-blanca.jpg' },
        { id: 3, name: 'Funda de papas', price: 3.00, stock: 0, pathImage: 'https://www.supermercadosantamaria.com/documents/10180/10504/65701_G.jpg' },
        { id: 4, name: 'Funda de fideos', price: 1.00, stock: 8, pathImage: 'https://mercadomi.com.ec/wp-content/uploads/2024/11/77563_G.jpg' },
        { id: 5, name: 'Funda de sal', price: 0.50, stock: 2, pathImage: 'https://www.supermercadosantamaria.com/documents/10180/10504/31187_M.jpg' },
        { id: 6, name: 'Funda de papas', price: 3.00, stock: 10, pathImage: 'https://www.supermercadosantamaria.com/documents/10180/10504/65701_G.jpg' },
        { id: 7, name: 'Funda de fideos', price: 1.00, stock: 8, pathImage: 'https://mercadomi.com.ec/wp-content/uploads/2024/11/77563_G.jpg' },
        { id: 8, name: 'Funda de sal', price: 0.50, stock: 2, pathImage: 'https://www.supermercadosantamaria.com/documents/10180/10504/31187_M.jpg' },
    ];

    const [productsState, setProductsState] = useState<Product[]>(products);
    const [cart, setCart] = useState<Cart[]>([]);
    const [showModal, setShowModal] = useState<boolean>(false);

    // 🔹 abrir modal solo si hay productos
    const hiddenModal = (): void => {
        if (cart.length === 0) {
            alert("No existe productos en el carrito");
            return;
        }
        setShowModal(!showModal);
    }

    // descontar stock
    const changeStockProduct = (id: number, quantity: number): void => {
        const updateProducts = productsState.map(item =>
            item.id === id
                ? { ...item, stock: item.stock - quantity }
                : item
        );
        setProductsState(updateProducts);
        addProduct(id, quantity);
    }

    // 🔹 comprar → vaciar carrito
    const handleBuy = () => {
        alert("Compra realizada con éxito");
        setCart([]);
        setShowModal(false);
    };

    // 🔹 agregar productos al carrito
    const addProduct = (id: number, quantity: number): void => {

        const product = productsState.find(product => product.id === id);
        if (!product) return;

        const existProduct = cart.find(item => item.id === id);

        if (existProduct) {
            const updatedCart = cart.map(item =>
                item.id === id
                    ? {
                        ...item,
                        quantity: item.quantity + quantity,
                        total: (item.quantity + quantity) * item.price
                    }
                    : item
            );
            setCart(updatedCart);

        } else {
            const newCart: Cart = {
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity,
                total: product.price * quantity
            };
            setCart([...cart, newCart]);
        }
    }

    return (
        <View style={{ flex: 1 }}>

            {/* HEADER */}
            <View style={stylesGlobal.headerHome}>
                <TitleComponent title='Productos' />

                <View style={stylesGlobal.iconHome}>
                    <Text style={stylesGlobal.textIconCart}>{cart.length}</Text>

                    <Icon
                        name='shopping-cart'
                        size={30}
                        color={cart.length === 0 ? '#ccc' : SECONDARY_COLOR}
                        onPress={cart.length === 0 ? undefined : hiddenModal}
                    />
                </View>
            </View>

            {/* LISTA PRODUCTOS */}
            <BodyComponent>
                <FlatList
                    data={productsState}
                    renderItem={({ item }) =>
                        <CardProductComponent
                            item={item}
                            changeStockProduct={changeStockProduct}
                        />
                    }
                    keyExtractor={item => item.id.toString()}
                    numColumns={2}
                    columnWrapperStyle={{ justifyContent: 'space-between' }}
                />
            </BodyComponent>

            {/* MODAL CARRITO */}
            <ModalCartComponent
                isVisible={showModal}
                cart={cart}
                hiddenModal={hiddenModal}
                onBuy={handleBuy}
            />

        </View>
    )
}