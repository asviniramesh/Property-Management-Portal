class Api::V1::AmenitiesController < Api::V1::BaseController
  before_action :require_admin!, except: %i[index show]

  def index
    scope = Amenity.where(unit_id: params[:unit_id]).order(created_at: :desc)
    records = paginate(scope)
    render_success(records, meta: pagination_meta(scope))
  end

  def show
    amenity = Amenity.find(params[:id])
    render_success(amenity)
  end

  def create
    amenity = Amenity.create!(amenity_params)
    render_success(amenity, status: :created)
  end

  def update
    amenity = Amenity.find(params[:id])
    amenity.update!(amenity_params)
    render_success(amenity)
  end

  def destroy
    amenity = Amenity.find(params[:id])
    amenity.destroy!
    head :no_content
  end

  private

  def amenity_params
    params.require(:amenity).permit(:unit_id, :name, :description, :status)
  end
end
