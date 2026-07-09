class Api::V1::AmenityAttributesController < Api::V1::BaseController
  before_action :require_admin!, except: %i[index show]

  def index
    scope = AmenityAttribute.where(amenity_id: params[:amenity_id]).order(created_at: :desc)
    records = paginate(scope)
    render_success(records, meta: pagination_meta(scope))
  end

  def show
    attribute = AmenityAttribute.find(params[:id])
    render_success(attribute)
  end

  def create
    attribute = AmenityAttribute.create!(amenity_attribute_params)
    render_success(attribute, status: :created)
  end

  def update
    attribute = AmenityAttribute.find(params[:id])
    attribute.update!(amenity_attribute_params)
    render_success(attribute)
  end

  def destroy
    attribute = AmenityAttribute.find(params[:id])
    attribute.destroy!
    head :no_content
  end

  private

  def amenity_attribute_params
    params.require(:amenity_attribute).permit(:amenity_id, :attribute_name, :attribute_value)
  end
end
