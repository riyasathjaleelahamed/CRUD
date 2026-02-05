import { useState, useEffect } from "react";
import { createUser, updateUser } from "../api/api";
import { userFields } from "./UserFields";

export default function UserModal({ editingUser, closeModal, localUpdate }) {
    const [formData, setFormData] = useState({});
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (editingUser) setFormData(editingUser);
    }, [editingUser]);

    const validate = () => {
        let newErrors = {};

        userFields.forEach(field => {
            if (field.required) {
                const value = formData[field.name] ? formData[field.name].toString().trim() : "";
                if (!value) {
                    newErrors[field.name] = `${field.label} is required`;
                }
            }
        });

        // Phone special 10-digit check
        const raw = formData.phone ? formData.phone.toString() : "";
        const digits = raw.replace(/\D/g, "");
        const lastTen = digits.slice(-10);
        if (lastTen.length !== 10) {
            newErrors.phone = "Phone number must contain 10 digits";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validate()) return;

        setSaving(true);

        if (editingUser) {
            const res = await updateUser(editingUser.id, formData);
            localUpdate("edit", res);

        } else {
            const res = await createUser(formData);
            localUpdate("add", res);
        }

        setSaving(false);
        closeModal();
    };


    return (
        <div className="modal show d-block" style={{ background: "#00000077" }}>
            <div className="modal-dialog modal-lg">
                <div className="modal-content">

                    <div className="modal-header">
                        <h5>{editingUser ? "Edit User" : "Add User"}</h5>
                        <button className="btn-close" onClick={closeModal}></button>
                    </div>


                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">

                            {userFields.map((field) => (
                                <div className="mb-3" key={field.name}>
                                    <label className="form-label">{field.label}</label>

                                    <input
                                        type={field.type}
                                        className={`form-control ${errors[field.name] ? "is-invalid" : ""}`}
                                        value={formData[field.name] || ""}
                                        onChange={(e) => {
                                            setFormData({ ...formData, [field.name]: e.target.value });
                                            setErrors({ ...errors, [field.name]: "" });
                                        }}
                                    />

                                    {errors[field.name] && (
                                        <div className="invalid-feedback">{errors[field.name]}</div>
                                    )}
                                </div>
                            ))}

                        </div>


                        <div className="modal-footer">
                            <button className="btn btn-secondary" type="button" onClick={closeModal}>
                                Cancel
                            </button>
                            <button className="btn btn-primary" type="submit">
                                Save
                            </button>
                        </div>

                    </form>

                </div>
            </div>
        </div>
    );
}
