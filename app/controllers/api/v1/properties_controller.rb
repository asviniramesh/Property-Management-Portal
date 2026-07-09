class Api::V1::PropertiesController < Api::V1::BaseController
  before_action :require_admin!, except: %i[index show]

  def index
    scope = Property.order(created_at: :desc)
    records = paginate(scope)
    render_success(records, meta: pagination_meta(scope))
  end

  def show
    property = Property.find(params[:id])
    render_success(property)
  end

  def create
    property = Property.create!(property_params)
    render_success(property, status: :created)
  end

  def update
    property = Property.find(params[:id])
    property.update!(property_params)
    render_success(property)
  end

  def destroy
    property = Property.find(params[:id])
    property.destroy!
    head :no_content
  end

  private

  def property_params
    params.require(:property).permit(:code, :name, :description, :country, :state, :city, :address, :zipcode, :status)
  end
end
