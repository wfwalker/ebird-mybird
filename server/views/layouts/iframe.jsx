var React = require('react');
var moment = require('moment')

class IframeLayout extends React.Component {
  constructor(props) {
    super(props);
    logger.debug('IframeLayout constructor', this.props.title)
  }

  generateHead() {
    return (
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, minimum-scale=1.0, initial-scale=1.0, user-scalable=yes" />

        <meta name="description" content="birdwalker.com: bird photos by Bill Walker" />
        
        <link rel="stylesheet" type="text/css" media="screen" href="/styles/app.css"></link>

        <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.4.1/css/bootstrap.min.css" crossorigin="anonymous"></link>

        <script src="https://code.jquery.com/jquery-3.4.1.min.js" crossorigin="anonymous"></script>
        <script src="https://cdn.jsdelivr.net/npm/popper.js@1.16.0/dist/umd/popper.min.js" crossorigin="anonymous"></script>
        <script src="https://stackpath.bootstrapcdn.com/bootstrap/4.4.1/js/bootstrap.min.js" crossorigin="anonymous"></script>

        <script type='text/javascript' src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-3-typeahead/4.0.2/bootstrap3-typeahead.min.js" crossorigin="anonymous"></script>
        <script type='text/javascript' src='/scripts/app.js'></script>

      </head>
    )
  }

  render() {
    return (
      <html>
        {this.generateHead()}
        <body>
          <div className="container">
            {this.props.children}
          </div>
        </body>
      </html>
    )
  }
}
 
export default IframeLayout
