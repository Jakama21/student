import {useState} from 'react'
import './Student.css'

export default function Student() {
    return (
        <div className="form-container">
            <h1>Student Registration Form</h1>

            <form onSubmit={(e) => e.preventDefault()}>

                <div className="form-row">
                    <div className="label-col">Roll no. :</div>
                    <div className="input-col">
                        <input type="text" name="roll_no" />
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Student name :</div>
                    <div className="input-col">
                        <input type="text" name="first_name" className="input-name" placeholder="First Name" />
                        <span className="separator">-</span>
                        <input type="text" name="last_name" className="input-name" placeholder="Last Name" />
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Father's name :</div>
                    <div className="input-col">
                        <input type="text" name="father_name" />
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Date of birth :</div>
                    <div className="input-col">
                        <input type="text" name="dob_day" className="input-small" placeholder="Day" />
                        <span className="separator">-</span>
                        <input type="text" name="dob_month" className="input-medium" placeholder="Month" />
                        <span className="separator">-</span>
                        <input type="text" name="dob_year" className="input-medium" placeholder="Year" />
                        <span className="hint-text">(DD-MM-YYYY)</span>
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Mobile no. :</div>
                    <div className="input-col">
                        <input type="text" name="country_code" className="input-small" defaultValue="+91" style={{ textAlign: 'center' }} />
                        <span className="separator">-</span>
                        <input type="text" name="mobile_no" />
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Email id :</div>
                    <div className="input-col">
                        <input type="email" name="email" />
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Password :</div>
                    <div className="input-col">
                        <input type="password" name="password" />
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Gender :</div>
                    <div className="input-col radio-group">
                        <label className="inline-label"><input type="radio" name="gender" value="male" /> Male</label>
                        <label className="inline-label"><input type="radio" name="gender" value="female" /> Female</label>
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Department :</div>
                    <div className="input-col checkbox-group">
                        <label className="inline-label"><input type="checkbox" name="dept" value="cse" /> CSE</label>
                        <label className="inline-label"><input type="checkbox" name="dept" value="it" /> IT</label>
                        <label className="inline-label"><input type="checkbox" name="dept" value="ece" /> ECE</label>
                        <label className="inline-label"><input type="checkbox" name="dept" value="civil" /> Civil</label>
                        <label className="inline-label"><input type="checkbox" name="dept" value="mech" /> Mech</label>
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Course :</div>
                    <div className="input-col">
                        <select name="course">
                            <option value="">----------------------- Select Current Course's -----------------------</option>
                            <option value="btech">B.Tech</option>
                            <option value="mtech">M.Tech</option>
                            <option value="bsc">B.Sc</option>
                            <option value="msc">M.Sc</option>
                        </select>
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Student photo :</div>
                    <div className="input-col">
                        <input type="file" name="student_photo" />
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">City :</div>
                    <div className="input-col">
                        <input type="text" name="city" />
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col" style={{ alignSelf: 'flex-start', paddingTop: 5 }}>Address :</div>
                    <div className="input-col">
                        <textarea name="address"></textarea>
                    </div>
                </div>

                <div className="button-row">
                    <input type="submit" value="Register" />
                </div>

            </form>
        </div>
    )
}