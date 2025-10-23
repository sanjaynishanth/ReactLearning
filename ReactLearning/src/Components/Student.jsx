import PropTypes from 'prop-types';

function Student(props) {
    return (
        <div>
            <table>
                <tbody>
                    <tr>
                        <th>Name</th>
                        <td>{props.name}</td>
                    </tr>
                    <tr>
                        <th>Age</th>
                        <td>{props.age}</td>
                    </tr>
                    <tr>
                        <th>Married</th>
                        <td>{props.isMarried ? "Yes" : "No"}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isMarried: PropTypes.bool,
}

Student.defaultProps = {
    name: "No name",
    age: 0,
    isMarried: false,
}

export default Student;
