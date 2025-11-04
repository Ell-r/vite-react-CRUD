import './Home.css';
import CategoriesList from "../categoriesList/CategoriesList.tsx";
import {type ICategoryListItem, useDeleteCategoryMutation, useGetCategoriesListQuery} from "../../services/categories/ApiCategory.ts";
import {useEffect, useState} from "react";
import * as React from "react";
import ModalWindow from "../modal/ModalConfirmWindow/ModalWindow.tsx";


const Home = () => {

    const [deleteCategory] = useDeleteCategoryMutation();
    const [categoriesList, setCategoriesList] = useState<ICategoryListItem[]>([]);
    const { data: categories} = useGetCategoriesListQuery();
    const [inputId, setInputId] = useState(1);
    const [errorInput, setErrorsInput] = useState('');
    const [modalWindowIsOpen, setModalWindowIsOpen] = useState<boolean>(false)

    useEffect(() => {
        if (categories)
            setCategoriesList(categories);
    },[categories]);

    const handleOnClickDeleteButton = (id: number) => {
        if (!id) {
            setErrorsInput("Айді не може бути порожнім");
            return;
        }
        setInputId(id);
        setModalWindowIsOpen(true);
    };

    const DeleteCategory = async (id: number) => {
        try{
            await deleteCategory(id).unwrap();
            setCategoriesList(prev => prev.filter(item => item.id !== id));
            setErrorsInput('');
        } catch (error: any) {
            setErrorsInput("Сталася помилка при видаленні категорії");
            console.error(error);
        }
    }


    const handleOnChangeInput = (event: React.ChangeEvent<HTMLInputElement>) =>{
        setInputId(parseInt(event.target.value));
    }

    return(
        <>
            <form className = "d-flex flex-column align-items-center mt-5">
                <div className="w-25 border p-5 rounded-3">
                    <label htmlFor="idForDelete">Введіть айді</label>
                    <input onChange={handleOnChangeInput} value = {inputId} name="idForDelete" id="idForDelete" type="number" className="form-control"/>
                    <label htmlFor={"idForDelete"} className={"text-danger"}>{errorInput}</label>
                    <button onClick={(e) => {
                        e.preventDefault();
                        handleOnClickDeleteButton(inputId);
                    }} className={"btn border border-gray w-100 mt-4"}>Видалити</button>
                </div>
            </form>

            <div className = "d-flex justify-content-center mt-5">
                <CategoriesList categoriesList = {categoriesList} handleOnClickDeleteButton = {handleOnClickDeleteButton}/>
            </div>

            <ModalWindow isOpen = {modalWindowIsOpen} onCloseDecline = {() => setModalWindowIsOpen(false)} onCloseAccept = {() => {
                setModalWindowIsOpen(false);
                DeleteCategory(inputId);
            }}/>

        </>
    );
}

export default Home;