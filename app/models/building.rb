class Building < ApplicationRecord
  belongs_to :property
  has_many :floors, dependent: :destroy
  validates :name, presence: true
end
