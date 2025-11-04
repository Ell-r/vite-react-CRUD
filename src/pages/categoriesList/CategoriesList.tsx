import './CategoriesList.css';
import type {ICategoryListItem} from "../../services/categories/ApiCategory.ts";

interface CategoriesProps {
    categoriesList: ICategoryListItem[];
    handleOnClickDeleteButton: (id: number) => void;
}


const Categories: React.FC<CategoriesProps> = ({ categoriesList, handleOnClickDeleteButton }) => {


    return (
        <table className="table categoriesListTable">
            <thead>
                <tr>
                    <th scope="col">Айді</th>
                    <th scope="col">Назва</th>
                    <th scope="col">UrlSlug</th>
                    <th scope="col">Пріоритет</th>
                    <th scope="col">Зображення</th>
                    <th scope="col">Видалення</th>
                </tr>
            </thead>
            <tbody>
                {categoriesList?.map(item => (
                    <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.title}</td>
                        <td>{item.urlSlug}</td>
                        <td>{item.priority}</td>
                        <td><img src = {item.image} alt = "image"/></td>
                        <td><button onClick={() => handleOnClickDeleteButton(item.id)} className={"btn border border-gray w-100 button"}>Видалити</button></td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default Categories;