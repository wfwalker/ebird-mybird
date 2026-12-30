var React = require('react');
import DefaultLayout from './layouts/default.jsx'
import BirdwalkerComponent from './birdwalkercomponent.jsx'
import PageHeading from './pageheading.jsx'
var moment = require('moment')

class Photo extends BirdwalkerComponent {
  constructor(props) {
    super(props);
  }

	render() {
		return (
			<DefaultLayout title={this.props['Common Name']}>
				<PageHeading title={this.props['Common Name']} subtitle={this.props['Scientific Name']} />
				<div className='mb-3'>
					{this.props.Location}{this.props.Location ? ', ' : ''}{moment(this.props.DateObject).format('MMMM DD, YYYY')}
					{this.props.WebUri && (
						<a className='btn btn-outline-primary btn-sm ml-3' href={this.props.WebUri} target='_blank' rel='noopener noreferrer'>
							View on birdwalker.com ↗
						</a>
					)}
				</div>

				<img className='img-fluid rounded shadow-sm' src={this.props['Photo URL']} alt={this.props['Common Name']} />
			</DefaultLayout>
		)
	}
}

export default Photo