export default function JobForm() {
    async function submitForm(formData) {
        "use server"; // marks that this is a server side function that can be called by client side code
        const formFields = {
            title: formData.get("title"),
            company: formData.get("company"),
            date: formData.get("date"),
            desc: formData.get("desc"),
            notes: formData.get("notes")
        };
        console.log("formFields", formFields);
    }
    return (
        <div>
            <h2>Add a Job</h2>
                <form action={submitForm}>
                <div>
                    <label>Title</label>
                    <input 
                    id="title" 
                    name="title" 
                    required
                    />
                </div>
                <div>
                    <label>Company</label>
                    <input 
                    id="company" 
                    name="company" 
                    required
                    />
                </div>
                <div>
                    <label>Date Applied</label>
                    <input type="date" 
                    id="date" 
                    name="date" 
                    />
                </div>
                <div>
                    <label>Description</label>
                    <textarea 
                    id="desc" 
                    name="desc" 
                    ></textarea>
                </div>
                <div>
                    <label>My Notes</label>
                    <textarea 
                    id="notes" 
                    name="notes" 
                    ></textarea>
                </div>
                <button type="submit" style={{backgroundColor: "blue", color: "white", padding: "8px 16px", borderRadius: "4px"}}>
                    Add Job
                </button>
            </form>
        </div>
    )
}