import streamlit as st
import requests

BASE_URL = "http://127.0.0.1:8000"

st.set_page_config(page_title="AI CRM", layout="wide")

st.title("🏥 AI CRM - HCP Interaction System")

menu = st.sidebar.selectbox(
    "Select",
    [
        "Create HCP",
        "View HCPs",
        "Log Interaction",
        "View Interactions"
    ]
)

# ===========================
# CREATE HCP
# ===========================

if menu == "Create HCP":

    st.header("Create HCP")

    name = st.text_input("Doctor Name")
    specialty = st.text_input("Specialty")
    hospital = st.text_input("Hospital")
    city = st.text_input("City")
    email = st.text_input("Email")

    if st.button("Save HCP"):

        data = {
            "name": name,
            "specialty": specialty,
            "hospital": hospital,
            "city": city,
            "email": email
        }

        response = requests.post(f"{BASE_URL}/hcp", json=data)

        if response.status_code == 200:
            st.success("HCP Created Successfully")
            st.json(response.json())
        else:
            st.error("Failed to create HCP")
            st.json(response.json())


# ===========================
# VIEW HCPs
# ===========================

elif menu == "View HCPs":

    st.header("All HCPs")

    response = requests.get(f"{BASE_URL}/hcp")

    if response.status_code == 200:
        st.json(response.json())
    else:
        st.error("Unable to fetch HCPs")


# ===========================
# LOG INTERACTION
# ===========================

elif menu == "Log Interaction":

    st.header("Log Interaction")

    doctor = st.text_input("Doctor")
    hospital = st.text_input("Hospital")
    date = st.text_input("Date (YYYY-MM-DD)")
    discussion = st.text_area("Discussion")

    if st.button("Submit Interaction"):

        data = {
            "doctor": doctor,
            "hospital": hospital,
            "date": date,
            "discussion": discussion
        }

        response = requests.post(
            f"{BASE_URL}/interaction",
            json=data
        )

        if response.status_code == 200:
            st.success("Interaction Logged Successfully")
            st.json(response.json())
        else:
            st.error("Failed to Log Interaction")
            st.json(response.json())


# ===========================
# VIEW INTERACTIONS
# ===========================

elif menu == "View Interactions":

    st.header("Interaction History")

    response = requests.get(f"{BASE_URL}/interaction")

    if response.status_code == 200:
        st.json(response.json())
    else:
        st.error("Unable to fetch interactions")