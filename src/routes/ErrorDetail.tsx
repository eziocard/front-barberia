import { isRouteErrorResponse, useRouteError } from "react-router-dom"

export default function ErrorDetail(){
    const error = useRouteError()
    console.log(error);
    
    return <div>{isRouteErrorResponse(error) ? "La página no existe": `Ha ocurrido un error ${(error as Error).message}`}</div>
}