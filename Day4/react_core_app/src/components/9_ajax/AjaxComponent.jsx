import React, { useEffect, useState } from 'react'
import { postApi } from '../../services/post-api-client';
import LoaderAnimation from '../common/LoaderAnimation';
import DataTable from '../common/DataTable';

const AjaxComponent = () => {
    const [state, setState] = useState({
        data: [],
        message: "Loading data, please wait...",
        flag: false
    });

    // useEffect(() => {
    //     postApi.getAllPosts().then(result => {
    //         setState({
    //             data: result,
    //             message: '',
    //             flag: true
    //         });
    //     }).catch(eMsg => {
    //         setState({
    //             data: [],
    //             message: eMsg,
    //             flag: true
    //         });
    //     });
    // }, []);

    useEffect(() => {
        const fecthData = async () => {
            try {
                const result = await postApi.getAllPosts();
                setState({
                    data: result,
                    message: '',
                    flag: true
                });
            } catch (eMsg) {
                setState({
                    data: [],
                    message: eMsg,
                    flag: true
                });
            }
        };
        fecthData();
    }, []);

    return (
        <>
            <div className="row mt-5">
                <h4 className="text-warning text-center text-uppercase font-weight-bold">{state.message}</h4>
            </div>

            {
                !state.flag ? <LoaderAnimation /> : null
            }

            <DataTable items={state.data}>
                <h4 className="text-primary text-uppercase font-weight-bold">Posts Table</h4>
            </DataTable>
        </>
    );
}

export default AjaxComponent;