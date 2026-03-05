/*
TODO (Header.jsx):
Create the entire Header component.

Requirements:
- Show the site title and a one-sentence description.
- Show summary numbers: totalPosts, totalLikes, totalDislikes.
*/

export default function Header({ totalPosts, totalLikes, totalDislikes }) {
    // TODO: Replace return null with your JSX

    return (
        <header className="header">
            <h1 className="title">GridBlog</h1>
            <p className="description">
                A website where you can share your blog posts.
            </p>

            <div className="summary">
                <ul>
                    <li>Total Posts: {totalPosts} </li>
                    <li>Total Likes: {totalLikes} </li>
                    <li>Total Dislikes: {totalDislikes} </li>
                </ul>
            </div>
        </header>
    );
}
