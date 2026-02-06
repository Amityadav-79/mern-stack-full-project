import React, { useContext, useEffect, useState } from 'react'
import PasswordContext from '../context/PasswordContext';

const Table = () => {

    const {setFormData,formData,handleReadForm,readData,setIsUpdate,setId,handleDeleteForm} = useContext(PasswordContext);

   

    useEffect(() => {
        handleReadForm();
    }, []);

    return (
        <div className='p-20'>


            <div className="relative overflow-x-auto bg-gray-200 shadow-xs rounded-base border border-default rounded-2xl">
                <table className="w-full text-sm text-left rtl:text-right text-body">
                    <thead className="bg-gray-800 text-white border-b border-default">
                        <tr>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Sr.No
                            </th>
                            <th scope="col" className="px-6 py-3 font-medium">
                                WebsiteName
                            </th>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Email ID / UserName
                            </th>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Password
                            </th>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Action
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            readData.map((item, index) => (
                                <tr key={item._id} className="odd:bg-neutral-primary even:bg-neutral-secondary-soft border-b border-default">
                                    <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
                                        {index + 1}
                                    </th>
                                    <td className="px-6 py-4">
                                        {item.websiteName}
                                    </td>
                                    <td className="px-6 py-4">
                                        {item.emailId}
                                    </td>
                                    <td className="px-6 py-4">
                                        {item.password}
                                    </td>
                                    <td className="px-6 py-4 flex gap-5">
                                        {/* <a href="#" className="font-medium text-fg-brand hover:underline">Edit</a> */}
                                        <i className="fa-solid fa-pen-to-square" 
                                        onClick={()=>{
                                            setFormData({...formData,emailId:item.emailId,password:item.password,websiteName:item.websiteName});
                                            setIsUpdate(true);
                                            setId(item._id);
                                        }}
                                        ></i>
                                        <i className="fa-solid fa-trash"
                                        onClick={()=>{
                                            handleDeleteForm(item._id);
                                        }}
                                        ></i>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>

        </div>
    )
}

export default Table
